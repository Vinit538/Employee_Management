
import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {

  let component: EmployeeList;
  let fixture: any;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:9090/api/employees';

  beforeEach(() => {

    TestBed.configureTestingModule({
      imports: [EmployeeList],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    fixture = TestBed.createComponent(EmployeeList);
    component = fixture.componentInstance;

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {

    fixture.detectChanges();

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('GET');

    req.flush([]);

    expect(component).toBeTruthy();
  });

});
