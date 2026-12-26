import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';

import { AppConfigService } from '../core/app-config.service';
import { LanguageSwitcherComponent } from '../core/language-switcher';

/** What the operator's optional Régie script collects, and how to refuse it. */
@Component({
  selector: 'app-privacy',
  imports: [RouterLink, TranslocoDirective, LanguageSwitcherComponent],
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class PrivacyComponent {
  readonly config = inject(AppConfigService);
}
