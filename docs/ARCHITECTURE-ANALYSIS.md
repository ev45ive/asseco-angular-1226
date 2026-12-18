# Analiza architektury: `features/deals`, `shared`, `core`

Stan na kod w `src/app`. Punkt odniesienia: [ARCHITECTURE.md](./ARCHITECTURE.md).
Wzorce docelowe dla nowych features: [FEATURE-GUIDELINES.md](./FEATURE-GUIDELINES.md).

Legenda: ✅ dobry wzorzec (kopiować) · ⚠️ odstępstwo od architektury / dług (nie kopiować).

---

## 1. Mapa zależności (stan faktyczny)

```
app.routes ──lazy──▶ features/deals/deals.routes.ts (default export)
app.routes ──────────▶ features/deals/pages|ui/*      ⚠️ importy wnętrza feature (DealsListPage, DealDetails, DealEditor, DealTasksList)
app.config ──────────▶ core/http/interceptors, core/providers/forms

features/deals/pages ─▶ ui, data, model, shared, core/providers
features/deals/ui    ─▶ model, shared, data(DealsStore) ⚠️ ui → data
features/deals/data  ─▶ model, core/api/deals-api ⚠️ API feature'a leży w core
core/api/deals-api   ─▶ features/deals/model ⚠️ core → feature (odwrócony kierunek)
core/http/interceptors ▶ core/api/deals-api (klasa Auth) ⚠️ Auth ukryty w pliku deals-api
shared/*             ─▶ tylko Angular/Material ✅ (brak zależności od domeny)
```

Kierunek zgodny z dokumentem: `app → shared`, `feature → shared`, `shared` bez zależności domenowych.
Kierunek złamany: `core → feature`, `app.routes → wnętrze feature`, `ui → data`.

---

## 2. `features/deals`

### Struktura
```
deals/
├── deals.routes.ts            ✅ default export, satisfies Route[]
├── model/    deal.ts, deal.schema.ts, deal-stage-config.ts, task.ts
├── data/     deals.store.ts, mock-deals.ts
├── pages/    deals-list-page/
└── ui/       deal-list, deal-list-item, deal-details, deal-editor, deal-stage-badge, deal-tasks-list
```
Brak: `index.ts` (publiczne API), `data/deals.api.ts`, `data/deals.mapper.ts`, testów.

### Co działa dobrze ✅
| Obszar | Wzorzec | Gdzie |
| --- | --- | --- |
| Routing | Lazy `loadChildren` + `export default [...] satisfies Route[]`; trasa statyczna `new` przed `:dealId` | `deals.routes.ts` |
| Master–detail | Strona-lista renderuje `<router-outlet />` dla szczegółów/edycji | `deals-list-page.ts` |
| Dane trasy | `withComponentInputBinding()` + `input<Deal['id']>()` dla `:dealId`; `ResolveFn` przez `inject(Store)` | `app.config.ts`, `deals.routes.ts` |
| Store | `@Service()`, prywatny cache encji `signal<Record<id, T>>` + publiczny `.asReadonly()`, niemutowalny upsert | `deals.store.ts` |
| Pobieranie | `rxResource` z `params`/`stream`/`defaultValue`; `tap(upsert)` zasila cache | `deals.store.ts` |
| Selektory | Metody zwracające `computed()` z `Signal<id>` (`selectDealById`) | `deals.store.ts` |
| Walidacja | Jedno źródło: schemat zod → `validateStandardSchema` w formularzu i `safeParse` w store przed zapisem | `deal.schema.ts`, `deal-editor.ts` |
| Formularze | Signal Forms (`form`, `FormField`, `FormRoot`), `submission.action` | `deal-editor.ts` |
| Szkic edycji | `linkedSignal` seedowany tylko zmianą `dealId` (odświeżenie cache nie kasuje edycji) | `deal-editor.ts` |
| Niezapisane zmiany | `canDeactivate` + flaga `saved` | `deals.routes.ts`, `deal-editor.ts` |
| Komponenty prezentacyjne | `input()` / `input.required()`, `computed()` do etykiet, `host` zamiast `@HostBinding` | `deal-stage-badge.ts`, `deal-list-item.ts` |
| Kompozycja | Content projection z selektorem (`[deal-list-filter]`) | `deal-list.ts` |
| Stylowanie wariantów | `host` `[attr.data-deal-stage]` + CSS custom properties jako szew do `ui-badge` | `deal-stage-badge.ts` |
| Typy | Indexed access `Deal['id']` zamiast duplikacji `string` | store, komponenty |
| A11y | `aria-labelledby`, `aria-label` na FAB, `ariaCurrentWhenActive`, `<ul aria-label>`, `@empty` | `deal-list*.ts`, `deals-list-page.ts` |

### Odstępstwa i dług ⚠️
1. **Komponenty routowane w `ui/`** – `DealDetails` i `DealEditor` są wpinane w trasy, czytają parametry i wstrzykują store → to strony; powinny być w `pages/`.
2. **`ui → data`** – `DealDetails`, `DealEditor` wstrzykują `DealsStore`. Docelowo: strona pobiera dane ze store i przekazuje je `input()`-ami; UI emituje `output()`.
3. **API w `core`** – `DealsAPI` leży w `core/api/deals-api.ts`, powinno być `features/deals/data/deals.api.ts`. `core` importuje `@feature/deals/model/deal` (odwrócona zależność).
4. **Brak `index.ts`** – `app.routes.ts` importuje wnętrze feature (w tym nieużywane `DealsListPage`, `DealEditor`, `DealDetails`), a trasa `contacts` używa `DealTasksList` z deals jako placeholdera.
5. **Zduplikowane źródła prawdy w modelu** – `DealStage` (typ), `DEAL_STAGES` (tablica) i `z.enum([...])` w schemacie powtarzają te same wartości; `Deal` i `dealSchema` są utrzymywane osobno; `Deal` jest zbudowany z trzech deklaracji `interface Deal` (declaration merging). Docelowo: `const` tablica → typ + `z.enum`, `Deal = z.infer<typeof dealSchema>` lub `satisfies`.
6. **Model zawiera klasy Tailwind** (`DealStageClass`, nieużywane) – model ma być czystym TS; styl należy do `ui/`.
7. **Kontakty w store deals** – `contactsCache`, `getContactResource`, `selectContactName` należą do przyszłego feature `contacts` (dostęp przez jego `index.ts`).
8. **Niespójny kontrakt store** – `saveDeal` zwraca `Observable`, `createDeal` rzuca synchronicznie i robi `console.log`; `filter` i `dealsAPI` są publicznie zapisywalne; `fetchDeals(filter)` ignoruje filtr.
9. **Mapper-placeholder** – `transformDeal` w API wstawia `contactName: '??'` i rzutuje `as Deal` (ukrywa niezgodność kontraktu).
10. **Higiena** – nieużywane importy w `deals-list-page.ts` (`DealsAPI`, `mockDeals`, `rxResource`, `HlmSkeleton`, `DealTasksList` w template, …), pusta `role=""`, `href="#"`, martwy kod w komentarzach, `HasUnsavedChanges` token zdefiniowany, ale guard używa interfejsu bezpośrednio; `DealTasksList` to stub.
11. **Stan ładowania/błędu** – tylko surowy tekst „Loading ...” / `error.message`; brak wspólnego prymitywu (shared) na loading/error/empty.
12. **Brak testów** (`*.spec.ts`) – store, schemat, guard i komponenty bez pokrycia.

---

## 3. `shared`

### Struktura
```
shared/
├── index.ts          barrel + tablice importów (SharedMaterial, SharedForms, SharedUI)
└── ui/
    ├── ui-card.ts                 (dyrektywa)
    ├── ui-badge/ui-badge.ts       (komponent)
    └── info-grid/{info-grid.ts, info-grid-item/info-grid-item.ts}
```

### Co działa dobrze ✅
- **Brak zależności domenowych** – żaden plik nie importuje z `features/` ani `core/`.
- **Dyrektywy jako prymityw layoutu** (`UiCard`, `InfoGrid`): styl na hoście (`host.class`), zero zbędnych wrapperów DOM.
- **Szew stylowania** przez CSS custom properties (`--badge-bg`, `--badge-text`) – wrapper domenowy ustawia, prymityw konsumuje.
- **Content projection z fallbackiem** (`InfoGridItem`: `label`/`value` input lub projekcja slotów).
- **Barrel eksportuje pojedyncze symbole** (tree-shaking) **oraz** gotowe tablice importów (`SharedUI`, `SharedMaterial`, `SharedForms`) do pola `imports`.

### Odstępstwa ⚠️
1. **Struktura niezgodna z ARCHITECTURE.md** – plik `ui-card.ts` leży luzem, pozostałe w podkatalogach; brak `forms/`, `directives/`, `pipes/`, `utils/` (OK dopóki niepotrzebne). Wybrać jedną konwencję (zob. guidelines: plik w katalogu `nazwa/nazwa.ts`).
2. **Dwa aliasy na jeden barrel** – `@shared/ui` → `shared/index`, a importy są mieszane (`@shared/ui`, `@shared/index`). Jeden alias.
3. **Nazewnictwo** – klasa `UIBadge` vs `UiCard`; selektory `ui-*` (shared) vs `info-grid` bez prefiksu.
4. **Błędy w tablicach** – `SharedMaterial` zawiera duplikaty (`MatFabButton`, `MatIcon`), `SharedUI` zawiera `MatButton`, `SharedForms` miesza Forms z `MatButton`. Tablice powinny być spójne tematycznie i bez duplikatów.
5. **Niepoprawny fallback CSS** w `ui-badge`: `var(--badge-bg, --mat-sys-secondary)` → powinno być `var(--badge-bg, var(--mat-sys-secondary))`; kolory tekstu/tła są zamienione względem semantyki tokenów (`secondary` vs `secondary-container`) – sprawdzić kontrast (WCAG AA).
6. **Semantyka `InfoGridItem`** – `role="term"`/`"definition"` bez nadrzędnej listy (`role="list"`/`<dl>`); `styles: ['']` zbędne.
7. **`DealStageBadge` (feature)** ustawia kolory na sztywno (`red`/`blue`/`green`) zamiast tokenów z `src/design/material-tokens.css`.
8. **Barrel importuje bezpośrednio Material/Forms** i re-eksportuje je – wygodne, ale rozmywa granicę „co jest naszym prymitywem”.

---

## 4. `core`

### Struktura
```
core/
├── api/deals-api.ts          ⚠️ API deals + klasa Auth
├── http/interceptors.ts      URL, Auth, Error + httpErrorHandler
├── model/api.model.ts        generowany (openapi-typescript) – nie edytować
├── pages/page-not-found/     stub
└── providers/forms.ts        provideFormConfig()
```

### Co działa dobrze ✅
- **Interceptory funkcyjne** (`HttpInterceptorFn`) rejestrowane przez `provideHttpClient(withInterceptors([...]))`; kolejność URL → Auth → Error jest jawna i ma znaczenie.
- **`URLInterceptor`** omija absolutne URL-e; feature używa ścieżek względnych (`'/deals'`).
- **Retry z exponential backoff + jitter**, timeout, mapowanie `HttpErrorResponse` → `Error(message)`; przekierowanie na 401.
- **`provideFormConfig()`** – funkcja `provideX()` zwracająca `Provider[]`, z `skipSelf` na rodzica; używana lokalnie w `providers` komponentu (zasięg = poddrzewo).
- **Typy API generowane z OpenAPI** (`npm run openapi`), dostęp przez `paths[...]`/`components['schemas']` – kontrakt jest sprawdzany kompilatorem (`satisfies keyof paths`).

### Odstępstwa ⚠️
1. **Feature'owy kod w `core`** (`core/api/deals-api.ts`) i **`Auth` w pliku deals** – `Auth` powinien być w `core/auth/auth.service.ts`.
2. **`core → feature`** (import `Deal` z deals w `core/api`).
3. **Hardcoded `API_URL`** w interceptorze – przenieść do `InjectionToken` (`core/config/app.tokens.ts`) / `environment`.
4. **Wszystkie interceptory w jednym pliku**; `import`y w środku pliku; `ErrorInterceptor` i `httpErrorHandler` robią podwójną obsługę błędów (retry/timeout/mapowanie + snackbar); dla `POST/PUT` retry bez idempotency jest ryzykowny.
5. **Przekierowanie na `/login`** – trasa nie istnieje (trafia w `**`).
6. **Brak layoutu** – shell (navbar, `router-outlet`) siedzi w `app.ts`; docelowo `core/layout/`.
7. **`PageNotFound`** to stub; `provideFormConfig()` zakomentowany w `app.config.ts`.
8. **Brak `core/index.ts`** – ARCHITECTURE.md zakłada, że feature zależy od `core/index` wyłącznie przez InjectionToken/abstrakcję/`@Service`.

---

## 5. Priorytety refaktoru (sugerowana kolejność)

1. Przenieść `DealsAPI` → `features/deals/data/deals.api.ts`, `Auth` → `core/auth/`; usunąć `core → feature`.
2. Dodać `features/deals/index.ts`; `app.routes.ts` zostawić tylko `loadChildren` (+ `PageNotFound`).
3. Przenieść `DealDetails`/`DealEditor` do `pages/`; wydzielić czyste `ui/deal-form` (inputs/outputs).
4. Ujednolicić model: jedno źródło dla stage (`as const` → typ + zod), `Deal` z `z.infer`.
5. Wyczyścić importy i martwy kod; naprawić `ui-badge` (fallback CSS, tokeny, kontrast).
6. Wydzielić `contacts` (store + `index.ts`); zastąpić `contactsCache` w deals.
7. Dodać testy (store, schemat, guard, komponenty prezentacyjne) i przekierowanie `/login`.
