import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { TransactionService } from '../transaction.service'; 

@Component({
  selector: 'app-admin',
  standalone: true,
  templateUrl: './admin.component.html',
  imports: [FormsModule, CommonModule], 
  styleUrls: ['./admin.component.css'],
})
export class AdminComponent implements OnInit {
    show:boolean=false;
  dress = {
    _id: '',
    name: '',
    price: 0,
    color: '',
    size: '',
    stock: 0,
    images: '',
    category: ''
  };
  dresses: any[] = [];
  transactions: any[] = []; 
  searchName: string = ''; 
  usernames: string[] = [];
  uname:string | null = '';

  constructor(private http: HttpClient, private router: Router, private transactionService: TransactionService) {}

  ngOnInit() {
    this.getDresses();
    this.getTransactions(); 
    this.getUsernames();
  }
 

  getUsernames() {
    this.http.get<{ uname: string }[]>('http://localhost:5000/api/users').subscribe({
        next: (response) => {
            this.usernames = response.map(user => user.uname); 
        },
        error: (error) => {
            console.error('Error fetching usernames:', error);
        }
    });
}

  getDresses() {
    this.http.get<any[]>('http://localhost:5000/api/dresses')
      .subscribe(dresses => {
        this.dresses = dresses;
      });
  }

  getTransactions() {
    if (this.searchName.trim()) {
      this.transactionService.getTransactions(this.searchName).subscribe(transactions => {
        this.transactions = transactions;
      }, error => {
        console.error('Error fetching transactions:', error);
      });
    } else {
      console.warn('No username provided for fetching transactions.');
      this.transactions = []; 
    }
  }
  

  searchTransactions() {
    
    this.transactionService.searchTransactionsByName(this.searchName).subscribe(
      transactions => {
        this.transactions = transactions; 
      },
      error => {
        console.error('Error fetching transactions:', error); 
      }
    );
  }
  

  back() {
    this.router.navigate(['']);
  }

  onSubmit() {
    if (this.validateForm()) {
      const formData = {
        name: this.dress.name,
        price: this.dress.price,
        color: this.dress.color,
        size: this.dress.size,
        stock: this.dress.stock,
        category: this.dress.category,
        images: this.dress.images
      };

      if (this.dress._id) {
        this.updateDress(formData);
      } else {
        this.http.post('http://localhost:5000/api/dresses', formData)
          .subscribe({
            next: (response) => {
              console.log('Dress added:', response);
              this.resetForm();
              this.getDresses();
            },
            error: (error) => {
              console.error('Error adding dress:', error);
              alert('Dress Added Successfully!');
            }
          });
      }
    } else {
      console.error('Form validation failed.');
      alert('Please fill in all required fields.');
    }
  }

  editDress(dress: any) {
    this.dress = { ...dress };
  }

  updateDress(formData: any) {
    this.http.put(`http://localhost:5000/api/dresses/${this.dress._id}`, formData)
      .subscribe({
        next: (response) => {
          console.log('Dress updated:', response);
          this.resetForm();
          this.getDresses();
        },
        error: (error) => {
          console.error('Error updating dress:', error);
          alert('Failed to update dress. Please try again.');
        }
      });
  }

  deleteDress(id: string) {
    if (confirm('Are you sure you want to delete this dress?')) {
      this.http.delete(`http://localhost:5000/api/dresses/${id}`)
        .subscribe({
          next: (response) => {
            console.log('Dress deleted:', response);
            this.getDresses();
          },
          error: (error) => {
            console.error('Error deleting dress:', error);
            alert('Dress Deleted Successfully!');
          }
        });
    }
  }

  hi(ele:any):void
  {
    this.show=!this.show;
    ele.value=this.show?"Hide":"Show";

  }

  validateForm(): boolean {
    return (
      this.dress.name?.trim() !== '' &&
      this.dress.price > 0 &&
      this.dress.color?.trim() !== '' &&
      this.dress.size?.trim() !== '' &&
      this.dress.stock >= 0 &&
      this.dress.category?.trim() !== '' &&
      this.dress.images?.trim() !== ''
    );
  }

  resetForm() {
    this.dress = {
      _id: '',
      name: '',
      price: 0,
      color: '',
      size: '',
      stock: 0,
      images: '',
      category: ''
    };
  }
}
