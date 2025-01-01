import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable, lastValueFrom } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';

type Request = {
  endpoint: string;
  method?: string;
  data?: object;
  queryParams?: {
    [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean>;
  };
  headers ?: {
    [header: string]: string | string[];
  }
}

type HttpBody = any
type HttpResp = HttpResponse<HttpBody>

@Injectable({ providedIn: 'root' })
export class ApiHelperService {
  constructor(private http: HttpClient) { }
  private readonly base_url: string = environment.base_url;

  public get(request : Request ): Promise<HttpBody> {
    return this.request({ ...request, method: 'GET' });
  }

  public post(request : Request): Promise<HttpBody> {
    return this.request({ ...request, method: 'POST'});
  }

  public put(request: Request): Promise<HttpBody> {
    return this.request({ ...request, method: 'PUT'});
  }

  public delete(request: Request): Promise<HttpBody> {
    return this.request({ ...request, method: 'DELETE'});
  }

  public async request({ endpoint, method = 'GET', data = {}, queryParams = {}, headers = {} } : Request): Promise<HttpBody> {
    const methodWanted = method.toLowerCase();

    const url = this.base_url + endpoint;
    
    const requestOptions = {
      params: queryParams,
      headers:headers
    };
  
    console.log(method, url, JSON.stringify(requestOptions), JSON.stringify(data));

    let req: Observable<HttpResp>;
    
    if (methodWanted === 'get') {
      req = this.http.get(url, { ...requestOptions, observe: 'response' });
    } else if (methodWanted === 'post') {
      req = this.http.post(url, data, { ...requestOptions, observe: 'response' });
    } else if (methodWanted === 'put') {
      req = this.http.put(url, data, { ...requestOptions, observe: 'response' });
    } else {
      req = this.http.delete(url, { ...requestOptions, observe: 'response' });
    }

    if (!req) {
      throw new Error(`error calling ${url} with method ${methodWanted}`);
    }

    return await lastValueFrom(req).then((res) => {
      return res.body;
    });
  }
}