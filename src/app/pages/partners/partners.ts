
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../../shared/highlight';

type PartnerTier = 'gold' | 'silver' | 'bronze';
interface Partner { name: string; isLocal: boolean; tier: PartnerTier; active: boolean; }

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  templateUrl: './partners.html',
  styleUrls: ['./partners.css']
})
export class PartnersComponent {
  partners: Partner[] = [
    { name: 'Luzon Logistics', isLocal: true,  tier: 'gold',  active: true },
    { name: 'Pacific Tech',    isLocal: false, tier: 'silver', active: true },
    { name: 'Metro Foods',     isLocal: true,  tier: 'bronze', active: false },
    { name: 'Global FinServe', isLocal: false, tier: 'gold',   active: true },
  ];
  showOnlyActive = false;
  toggleActiveFilter() { this.showOnlyActive = !this.showOnlyActive; }
  get filteredPartners(): Partner[] {
    return this.showOnlyActive ? this.partners.filter(p => p.active) : this.partners;
  }
}
