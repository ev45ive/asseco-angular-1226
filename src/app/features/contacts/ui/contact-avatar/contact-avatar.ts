import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Contact } from '../../model/contact';
import { initials } from '../../model/contact.rules';

@Component({
  selector: 'app-contact-avatar',
  imports: [NgOptimizedImage],
  // Decorative: the contact name is always rendered next to the avatar
  template: `
    @if (contact().avatarUrl; as url) {
      <img class="size-full object-cover" alt="" [ngSrc]="url" [width]="size()" [height]="size()" />
    } @else {
      <span class="text-title-md" aria-hidden="true">{{ initials() }}</span>
    }
  `,
  host: {
    class:
      'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-container-highest text-on-surface-variant',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
})
export class ContactAvatar {
  readonly contact = input.required<Pick<Contact, 'firstName' | 'lastName' | 'avatarUrl'>>();
  readonly size = input(56);

  readonly initials = computed(() => initials(this.contact()));
}
