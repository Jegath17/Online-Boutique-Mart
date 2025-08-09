import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface BoutiqueItem {
  id?: number;
  image: string;
  price: number;
  stock: number;
  size: string;
  color: string;
}


@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiUrl = 'http://localhost:5000'; 

  constructor(private http: HttpClient) { }

  getAllItems(): Observable<BoutiqueItem[]> {
    return this.http.get<BoutiqueItem[]>(this.apiUrl);
  }

  insertItem(item: BoutiqueItem): Observable<BoutiqueItem> {
    return this.http.post<BoutiqueItem>(this.apiUrl, item);
  }

  updateItem(item: BoutiqueItem): Observable<BoutiqueItem> {
    return this.http.put<BoutiqueItem>(`${this.apiUrl}/${item.id}`, item);
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
