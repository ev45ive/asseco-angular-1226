import { inject, Provider } from '@angular/core';
import { ErrorStateMatcher, ShowOnDirtyErrorStateMatcher } from '@angular/material/core';
import {
  MatFormFieldDefaultOptions,
  MAT_FORM_FIELD_DEFAULT_OPTIONS,
} from '@angular/material/form-field';

export function provideFormConfig(config?: MatFormFieldDefaultOptions): Provider[] {
  return [
    // {
    //  injection token.
    //   provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
    //   useValue: {
    //     ...parent,
    //     appearance: 'outline',
    //     ...config,
    //   } satisfies MatFormFieldDefaultOptions,
    // },
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useFactory: () => {
        const parent = inject(MAT_FORM_FIELD_DEFAULT_OPTIONS, { skipSelf: true, optional: true });

        return {
          ...parent,
          appearance: 'outline',
          ...config,
        } satisfies MatFormFieldDefaultOptions;
      },
    },
    ShowOnDirtyErrorStateMatcher, // Local Singleton
    {
      // useClass: ShowOnDirtyErrorStateMatcher, // new Instance
      provide: ErrorStateMatcher,
      useExisting: ShowOnDirtyErrorStateMatcher, // reuse Instance
    },
  ];
}
