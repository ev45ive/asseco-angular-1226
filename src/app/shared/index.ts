import { InfoGrid } from './ui/info-grid/info-grid';
import { InfoGridItem } from './ui/info-grid/info-grid-item/info-grid-item';
import { UiCard } from './ui/ui-card';
import { UIBadge } from './ui/ui-badge/ui-badge';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAnchor, MatButton, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

// Direct exports for Compiler treeshaking:
export { InfoGrid, InfoGridItem, UiCard, UIBadge };
export { ReactiveFormsModule, MatAnchor, MatButton, MatFabButton, MatIcon };

// Import arrays:
export const SharedMaterial = [MatAnchor, MatFabButton, MatIcon, MatButton, MatFabButton, MatIcon];

export const SharedForms = [ReactiveFormsModule, MatButton, FormsModule];

export const SharedUI = [InfoGrid, InfoGridItem, UiCard, UIBadge, MatButton];

// @NgModule({
//     declarations: [UiCard],
//     imports: [ CommonModule, MatButton ],
//     exports: [MatButton],
//     providers: [],
// })
// export class SharedModule {}
