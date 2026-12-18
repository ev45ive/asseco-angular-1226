# Przewodnik: tworzenie nowych features (wzorce i dobre praktyki)

Uzupełnia [ARCHITECTURE.md](./ARCHITECTURE.md) (struktura i granice) o konkretne wzorce wyciągnięte z feature `deals`.
Analiza stanu obecnego i znane odstępstwa: [ARCHITECTURE-ANALYSIS.md](./ARCHITECTURE-ANALYSIS.md).
Fragmenty kodu używają `deals` jako wzoru – zamień nazwy na własną encję.

---

## 1. Zasady nadrzędne

1. **Kierunek zależności** (nigdy odwrotnie):
   `app → feature(routes) · feature → shared · feature → core (token/@Service) · feature → inny feature (tylko przez jego index.ts) · core → shared`.
2. **`shared` i `core` nie importują z `features/`.** Jeśli potrzebujesz typu domenowego w `core`, to kod należy do feature.
3. **Wewnątrz feature**: `pages → ui, data, model` · `ui → model` · `data → model` · `model` = czysty TS (zero Angulara).
4. **Strony orkiestrują, UI prezentuje.** Komponenty w `ui/` nie wstrzykują store ani `Router` – dostają dane przez `input()` i zgłaszają zdarzenia przez `output()`.
5. **Jedno źródło prawdy**: wartość/typ/reguła definiowana raz (stałe → typ → schemat → etykiety).
6. **Nie kopiuj wzorców oznaczonych ⚠️** w analizie (np. API w `core`, komponent routowany w `ui/`).

---

## 2. Szkielet feature

Generuj przez `ng generate` (zgodnie z `angular.json`), potem uzupełnij.

```
features/<name>/
├── <name>.routes.ts      # trasy + providers; export default [...] satisfies Route[]
├── index.ts              # publiczne API (typy, tokeny, selektory, komponenty-widgety)
├── pages/<page>/<page>.ts            # komponenty routowane
├── ui/<component>/<component>.ts     # prezentacja (inputs/outputs)
├── data/<name>.api.ts                # HttpClient + mapowanie DTO → model
├── data/<name>.store.ts              # stan (signals) + rxResource
├── data/<name>.mapper.ts             # opcjonalnie: DTO ↔ model
├── model/<entity>.ts                 # typy, stałe domenowe
├── model/<entity>.schema.ts          # schemat zod (walidacja)
└── model/<entity>.rules.ts           # opcjonalnie: czysta logika domenowa
```

Konwencje nazw: plik = nazwa kebab-case, katalog = nazwa komponentu (`deal-card/deal-card.ts`), klasa PascalCase **bez** sufiksu `Component`. Selektor: `app-<nazwa>` dla komponentów feature, `ui-<nazwa>` dla prymitywów `shared`.

### Aliasy importów
- Poza feature: `@core/...`, `@shared/...` (jeden barrel `@shared/ui`), inny feature → `@feature/<name>` (barrel `index.ts`).
- Wewnątrz feature: ścieżki **względne** (`../../model/deal`), a nie alias własnego feature.
- Nowy feature wymaga wpisu w `tsconfig.json` → `paths` (lub ogólnego `"@feature/*": ["./src/app/features/*"]`).

---

## 3. Routing

```ts
// <name>.routes.ts
const itemResolver: ResolveFn<Item> = (route) =>
  inject(ItemsStore).loadItem(route.paramMap.get('itemId') ?? '');

export default [
  {
    path: '',
    component: ItemsListPage,          // master – zawiera <router-outlet />
    providers: [],                     // providery w zasięgu feature (np. store tylko dla feature)
    children: [
      { path: 'new', component: ItemEditPage, canDeactivate: [unsavedChangesGuard] }, // statyczne przed :param
      { path: ':itemId', component: ItemDetailPage, resolve: { item: itemResolver } },
      { path: ':itemId/edit', component: ItemEditPage, resolve: { item: itemResolver }, canDeactivate: [unsavedChangesGuard] },
    ],
  },
] satisfies Route[];
```

```ts
// app.routes.ts – wyłącznie lazy
{ path: 'items', loadChildren: () => import('./features/items/items.routes') },
```

Zasady:
- Zawsze **lazy** `loadChildren` + `export default`; `app.routes.ts` nie importuje komponentów feature.
- Parametry trasy → `input()` (włączone `withComponentInputBinding()`); nie wstrzykuj `ActivatedRoute` bez potrzeby.
- Dane potrzebne do renderu → `resolve` (funkcje `ResolveFn` z `inject()`), zwracające `Observable`.
- Strażnik niezapisanych zmian: kontrakt `HasUnsavedChanges` (interfejs + `InjectionToken`) – strona go implementuje, guard (`CanDeactivateFn<HasUnsavedChanges>`) tylko wywołuje.
- Linki względne (`[routerLink]="['edit']"`, `[routerLink]="[item().id]"`) – feature nie zna prefiksu z `app.routes`.

---

## 4. Model (`model/`) – czysty TypeScript

```ts
// model/deal-stage.ts – jedno źródło dla wartości
export const DEAL_STAGES = ['new', 'proposal', 'negotiation', 'closed-lost', 'closed-won'] as const;
export type DealStage = (typeof DEAL_STAGES)[number];

export const DEAL_STAGE_LABEL: Record<DealStage, string> = { /* ... */ };
```

```ts
// model/deal.schema.ts
export const dealSchema = z.object({
  id: z.string(),
  title: z.string().min(3, { message: 'Title too short' }).max(100, { message: 'Title must be at most 100 characters' }),
  stage: z.enum(DEAL_STAGES),
  value: z.number({ message: 'Value must be a number' }).min(0, { message: 'Value cannot be negative' }),
});

export type Deal = z.infer<typeof dealSchema>;   // typ wynika ze schematu
```

Zasady:
- Zero importów z `@angular/*`, `rxjs`, Material, Tailwind. Style/klasy CSS należą do `ui/`.
- `Record<Union, ...>` dla etykiet/konfiguracji – kompilator wymusza komplet.
- **Komunikaty walidacji w schemacie** (czytelne dla użytkownika), nie w szablonach.
- Indexed access (`Deal['id']`) dla typów powiązanych z modelem (parametry, payloady eventów).
- Jedna deklaracja interfejsu na encję (bez declaration merging).
- Reguły biznesowe jako czyste funkcje w `*.rules.ts` – łatwe do testów bez TestBed.

---

## 5. Data: API, mapper, store

### API (`data/<name>.api.ts`)
```ts
@Service()
export class DealsApi {
  private readonly http = inject(HttpClient);

  fetchDeals(filter = '') {
    type Resp = paths['/deals']['get']['responses']['200']['content']['application/json'];
    return this.http
      .get<Required<Resp>>('/deals' satisfies keyof paths, { params: { filter } })
      .pipe(map((r) => r.items.map(toDeal)));          // mapper DTO → model
  }
}
```
- Ścieżki względne (prefiks dodaje `URLInterceptor`), typy z `@core/model/api.model` (plik generowany – `npm run openapi`, nie edytować).
- API zwraca **model**, nie DTO; mapowanie w `*.mapper.ts`, bez rzutowania `as`.
- Tylko `Observable` (bez `subscribe` w API). Błędy obsługuje `ErrorInterceptor`.

### Store (`data/<name>.store.ts`)
```ts
@Service()
export class DealsStore {
  private readonly api = inject(DealsApi);

  readonly filter = signal('');

  // 1) Cache encji: prywatny zapis, publiczny odczyt, niemutowalny upsert
  private readonly cache = signal<Readonly<Record<Deal['id'], Deal>>>({});
  readonly byId = this.cache.asReadonly();

  // 2) Lista: rxResource reaguje na params, wynik zasila cache
  readonly dealsResource = rxResource({
    params: () => ({ filter: this.filter() }),
    stream: ({ params }) => this.api.fetchDeals(params.filter).pipe(tap((d) => this.upsertMany(d))),
    defaultValue: [],
  });

  // 3) Selektory – computed z Signal<id>
  selectById(id: Signal<Deal['id'] | undefined>) {
    return computed(() => (id() ? this.byId()[id()!] : undefined));
  }

  // 4) Komendy zwracają Observable; walidacja przed wysłaniem; po sukcesie aktualizacja cache
  save(draft: Deal) {
    const parsed = dealSchema.safeParse(draft);
    if (!parsed.success) return throwError(() => parsed.error);
    return this.api.save(parsed.data.id, parsed.data).pipe(
      tap((saved) => { this.upsert(saved); this.dealsResource.reload(); }),
    );
  }

  private upsert(deal: Deal) { this.cache.update((c) => ({ ...c, [deal.id]: deal })); }
  private upsertMany(deals: Deal[]) {
    this.cache.update((c) => ({ ...c, ...Object.fromEntries(deals.map((d) => [d.id, d])) }));
  }
}
```
Zasady:
- `@Service()` + `inject()`. Stan = signals; **bez `mutate`**, tylko `set`/`update` z nowym obiektem.
- Na zewnątrz tylko odczyt (`asReadonly()`); zapis wyłącznie metodami store. Prywatne `api`.
- **Jedna encja → jeden cache.** Cudze encje (np. kontakty) pobieraj przez `index.ts` ich feature, nie duplikuj w swoim store.
- Zasięg: singleton (`@Service()` domyślnie root) dla współdzielonej listy; `rxResource` per komponent (fabryka z `Signal<id>`) dla stanu lokalnego; store tylko dla feature → `providers` na trasie.
- Spójny kontrakt komend: **wszystkie** `create/update/delete` zwracają `Observable` i walidują tak samo (żadnych `console.log`/synchronicznych `throw`).
- `params: () => undefined` wstrzymuje `rxResource` (brak id → brak żądania).

---

## 6. Strony (`pages/`)

```ts
@Component({
  selector: 'app-item-detail-page',
  imports: [ItemDetails],
  template: `<app-item-details [item]="item()" [isLoading]="..." (edit)="onEdit()" />`,
})
export class ItemDetailPage {
  private readonly store = inject(ItemsStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly itemId = input.required<Item['id']>();      // z trasy
  readonly item = this.store.selectById(this.itemId);  // computed ze store

  onEdit() { this.router.navigate(['edit'], { relativeTo: this.route }); }
}
```
- Strona: `inject(Store)`, `Router`, parametry trasy, nawigacja, obsługa efektów (zapis → nawigacja).
- Stany asynchroniczne (loading/error/empty) obsługuj **jawnie** w szablonie: `resource.isLoading()`, `resource.error()`, `@empty`.
- Formularze: **Signal Forms** (`form`, `FormField`, `FormRoot`), walidacja `validateStandardSchema(schema, zodSchema)`; szkic jako `linkedSignal` seedowany tylko zmianą id (`untracked` na cache), żeby odświeżenie danych nie kasowało edycji.
- `submission.action` → `await firstValueFrom(store.save(...))`, następnie nawigacja; flaga „zapisano” dla guardu.

---

## 7. UI feature'a (`ui/`)

```ts
@Component({
  selector: 'app-deal-list-item',
  imports: [CurrencyPipe, DealStageBadge, RouterLink],
  host: { class: 'block' },
  template: `...`,
})
export class DealListItem {
  readonly deal = input.required<Deal>();
  readonly selected = output<Deal['id']>();   // payload spójny z modelem
}
```
- Wejścia: `input()` / `input.required()`; dwukierunkowe: `model()`; pochodne: `computed()`.
- Bez `@HostBinding`/`@HostListener` – tylko `host: {}` (`'[attr.data-x]'`, `'(click)'`, `class`).
- Bez `ngClass`/`ngStyle` – `[class]="{...}"`, `[style.x]`. Bez `CommonModule` – importuj pojedyncze pipes (`CurrencyPipe`, `DatePipe`), podając walutę jawnie.
- Natywny control flow (`@if/@for/@switch`), `@for` zawsze z `track` (id encji), `@empty` dla pustej listy.
- **Wariant domenowy = cienki wrapper** na prymitywie `shared`:
  `DealStageBadge` mapuje `DealStage` → etykieta + `data-deal-stage` na hoście, a `ui-badge` konsumuje `--badge-bg/--badge-text`.
  Wartości kolorów z tokenów (`var(--mat-sys-*)`, `src/design/material-tokens.css`), nie `red/blue`.
- Content projection z selektorami (`<ng-content select="[slot]">`) i fallbackiem dla elementów konfigurowalnych.
- Małe komponenty → inline `template`; zewnętrzne pliki zawsze ścieżką względną.

---

## 8. `shared` – kiedy i jak dodawać

Dodaj do `shared` dopiero, gdy element: **(a) nie zna domeny**, **(b) jest użyty lub gotowy do użycia w ≥ 2 features**. Do tego czasu zostaje w feature.

Wzorce:
- **Dyrektywa hostowa** dla czystego stylu/layoutu (bez wrappera DOM): `UiCard`, `InfoGrid`.
  ```ts
  @Directive({ selector: 'ui-card, [ui-card]', host: { class: 'grid gap-4 rounded-sm border ...' } })
  export class UiCard {}
  ```
- **Komponent** gdy potrzebny własny szablon/slots (`UiBadge`, `InfoGridItem`).
- **Szew stylowania**: CSS custom properties z poprawnymi, zagnieżdżonymi fallbackami:
  `background: var(--badge-bg, var(--mat-sys-secondary-container));`
- **Semantyka i a11y**: poprawne role/elementy (`<dl>/<dt>/<dd>` zamiast samotnych `role="term"`), kontrast AA, focus.
- Nazwy: prefiks `ui-`, klasa `Ui*` (spójnie: `UiBadge`, nie `UIBadge`).

Barrel `shared/index.ts`:
- Eksportuj **pojedyncze symbole** (tree-shaking) oraz **małe spójne tablice** do `imports` (`SharedUI`, `SharedForms`, `SharedMaterial`).
- Bez duplikatów, bez mieszania tematów (Material ≠ Forms ≠ nasze prymitywy).
- Komponent domenowy nigdy nie trafia do `shared` (np. `DealStageBadge` zostaje w deals).

---

## 9. `core` – kiedy i jak dodawać

Do `core` trafia infrastruktura całej aplikacji, **bez wiedzy o encjach**: auth, http, layout, konfiguracja, strony systemowe (404).

- Konfiguracja: `InjectionToken` w `core/config/app.tokens.ts` (np. `API_URL`), nie stałe w interceptorach.
- Funkcje `provideX()` zwracające `Provider[]` (`provideFormConfig`) – rejestrowane globalnie w `app.config.ts` lub lokalnie w `providers` komponentu/trasy.
- Interceptory: **funkcyjne**, jeden plik = jeden interceptor (`auth.interceptor.ts`, `error.interceptor.ts`), kolejność w `withInterceptors([...])` jawna: URL → Auth → Error.
  Retry tylko dla metod idempotentnych (GET); komunikat dla użytkownika w jednym miejscu.
- Serwisy współdzielone (np. `Auth`) jako `@Service()` w `core/auth/`; feature używa ich przez publiczne API `core`.
- `core/model/api.model.ts` jest generowany – nie edytować ręcznie.
- Nigdy `import ... from '@feature/...'` w `core`.

---

## 10. Styl, UI i dostępność

- Material dla standardowych kontrolek; Tailwind dla layoutu (grid/flex/gap, `md:` responsywność – elementy się zawijają/stackują).
- Kolory, typografia, narożniki, elewacje z tokenów (`src/design/material-tokens.css`) – bez zahardkodowanych wartości.
- Semantyczny HTML, każdy `input` z `mat-label`, ikony przycisków z `aria-label`, `aria-current` dla aktywnego linku, brak pustych `role=""` i `href="#"`.
- Całość musi przechodzić AXE i WCAG AA; zachowuj istniejące identyfikatory testowe.

---

## 11. Testy i weryfikacja

- **Model**: testy jednostkowe schematu zod i `*.rules.ts` (bez TestBed).
- **Store**: `HttpTestingController`/mock `Api`; sprawdź upsert cache, walidację przed zapisem, `reload` listy po zapisie.
- **Guard/resolver**: `TestBed.runInInjectionContext`.
- **UI**: renderowanie dla `input()`, emisja `output()`; kolejne warianty jako osobne przypadki.
- Weryfikuj na działającym `ng serve` (`npm start`); zgłaszaj, czy sprawdzono wizualnie i a11y. Testy: `npm test`.

---

## 12. Checklista nowego feature

- [ ] `ng generate` dla routes/pages/ui/store/model; struktura jak w §2.
- [ ] `<name>.routes.ts` (default export, `satisfies Route[]`) + lazy wpis w `app.routes.ts`.
- [ ] `index.ts` – tylko to, czego potrzebują inne features.
- [ ] Alias w `tsconfig.json` → `paths`.
- [ ] Model: stałe `as const` → typ → schemat zod → etykiety; bez Angulara.
- [ ] `data/<name>.api.ts` (typy z `api.model`, mapper) i `data/<name>.store.ts` (cache + `rxResource` + selektory + komendy zwracające `Observable`).
- [ ] Strony orkiestrują; `ui/` bez store/Router, `input()`/`output()`.
- [ ] Loading / error / empty obsłużone jawnie.
- [ ] Brak importów: `core → feature`, `shared → feature`, wnętrze innego feature.
- [ ] Brak `@HostBinding`/`@HostListener`/`ngClass`/`ngStyle`/`CommonModule`/`*ngIf`.
- [ ] Tokeny zamiast kolorów, responsywny layout, AXE/WCAG AA.
- [ ] Testy modelu i store; brak nieużywanych importów i martwego kodu.
