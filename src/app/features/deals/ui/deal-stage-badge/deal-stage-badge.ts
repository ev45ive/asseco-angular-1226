import { Component, input, computed } from '@angular/core';
import { DealStage } from '@feature/deals/model/deal';
import { DealStageLabel } from '@feature/deals/model/deal-stage-config';
import { SharedUI } from '@shared/index';

@Component({
  selector: 'deal-stage-badge',
  imports: [SharedUI],
  template: `<ui-badge>{{ label() }}</ui-badge>`,
  styles: `
    :host([data-deal-stage='negotiation']) {
      --badge-text: red;
      --badge-bg: blue;
    }
    :host([data-deal-stage='closed-lost']) {
      --badge-text: blue;
      --badge-bg: green;
    }
  `,
  host: { '[attr.data-deal-stage]': 'stage()' },
})
export class DealStageBadge {
  stage = input.required<DealStage>();

  label = computed(() => DealStageLabel[this.stage()]);
  // classes = computed(() => DealStageClass[this.stage()]);
}
