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

  it('should propagate config loading errors without setting a fallback', async () => {
    const promise = service.loadConfig();

    const req = httpMock.expectOne('/config.json');
    req.error(new ProgressEvent('error'));

    await expect(promise).rejects.toBeDefined();

    expect(service.config()).toBeNull();
  });

  it('should throw when the backend URL is requested before config is loaded', () => {
    expect(() => service.getBackendUrl()).toThrowError('Configuration has not been loaded');
  });
});
