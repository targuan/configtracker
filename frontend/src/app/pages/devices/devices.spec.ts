import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { Devices } from './devices';
import { ConfigService } from '../../core/services/config.service';

describe('Devices', () => {
  let component: Devices;
  let fixture: ComponentFixture<Devices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Devices, HttpClientTestingModule],
      providers: [
        {
          provide: ConfigService,
          useValue: { getBackendUrl: () => 'https://test.api.com/api' }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Devices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
