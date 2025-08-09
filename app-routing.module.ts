import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { ForgpassComponent } from './forgpass/forgpass.component';
import { MenComponent } from './men/men.component';
import { Ch1Component } from './ch1/ch1.component';
import { WomenComponent } from './women/women.component';
import { KidsComponent } from './kids/kids.component';
import { PaymentComponent } from './payment/payment.component';
import { RegSuccessComponent } from './reg-success/reg-success.component';
import { WelcomeloginComponent } from './welcomelogin/welcomelogin.component';
import { PaySuccessComponent } from './pay-success/pay-success.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { AddcartComponent } from './addcart/addcart.component';
import { MainfrontComponent } from './mainfront/mainfront.component';
import { AllComponent } from './all/all.component';
import { AdminComponent } from './admin/admin.component';
import { Login1Component } from './login1/login1.component'; 
import { FeedbackComponent } from './feedback/feedback.component'; 
import { CheckoutComponent } from './checkout/checkout.component';
import { DressService } from './dress.service';
import { ReceiptComponent } from './receipt/receipt.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'login1',component:Login1Component},
  {path:'', redirectTo: '/login1', pathMatch:'full'},
  {path:'register',component:RegisterComponent},
  {path:'reg-success',component:RegSuccessComponent},
  {path:'login',component:LoginComponent},
  {path:'welcomelogin',component:WelcomeloginComponent},
  {path:'forgpass',component:ForgpassComponent},
  {path:'men',component:MenComponent},
  {path:'women',component:WomenComponent},
  {path:'kids',component:KidsComponent},
  {path:'payment',component:PaymentComponent},
  {path:'pay-success',component:PaySuccessComponent},
  {path:'contact',component:ContactComponent},
  {path:'addcart',component:AddcartComponent},
  {path:'Mainfront',component:MainfrontComponent},
  {path:'all',component:AllComponent},
  {path:'admin',component:AdminComponent},
  {path:'feedback',component:FeedbackComponent},
  {path:'checkout',component:CheckoutComponent},
  {path:'receipt',component:ReceiptComponent},
  {path:'transaction-history',component:TransactionHistoryComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes), FormsModule],
            
  exports: [RouterModule]
})
export class AppRoutingModule { }
