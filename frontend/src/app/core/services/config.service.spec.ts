import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ConfigService } from './config.service';

describe('ConfigService', () => {
  let service: ConfigService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ConfigService]
    });
    service = TestBed.inject(ConfigService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load config from /config.json', async () => {
    const mockConfig = { backendUrl: 'https://test.api.com/api' };

    const promise = service.loadConfig();

    const req = httpMock.expectOne('/config.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockConfig);

    await promise;

    expect(service.config()).toEqual(mockConfig);
    expect(service.getBackendUrl()).toBe('https://test.api.com/api');
  });

  it('should use default config if loading fails', async () => {
    const promise = service.loadConfig();

    const req = httpMock.expectOne('/config.json');
    req.error(new ProgressEvent('error'));

    await promise;

    expect(service.getBackendUrl()).toBe('https://ct.hype-42.infra.targuan.fr/api');
  });

  it('should return default backend URL when config is not loaded', () => {
    expect(service.getBackendUrl()).toBe('https://ct.hype-42.infra.targuan.fr/api');
  });
});
