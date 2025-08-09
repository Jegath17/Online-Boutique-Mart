import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Ch1Component } from './ch1/ch1.component';
import { Ch2Component } from './ch2/ch2.component';
import { MyDComponent } from './my-d/my-d.component';
import { JegathCustomComponent } from './jegath-custom/jegath-custom.component';
import { HighlightDirective } from './highlight.directive';
import { MyPipeComponent } from './my-pipe/my-pipe.component';
import { JegathPipePipe } from './jegath-pipe.pipe';
import { MylenPipe } from './mylen.pipe';
import { GradePipe } from './grade.pipe';
import { TipsPipe } from './tips.pipe';
import { JegathPipeComponent } from './jegath-pipe/jegath-pipe.component';
import { JegathFormComponent } from './jegath-form/jegath-form.component';
import { RegisterComponent } from './register/register.component';
import { ForgpassComponent } from './forgpass/forgpass.component';
import { MenComponent } from './men/men.component';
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
import { LoginComponent } from './login/login.component';
import { LoginService } from './login.service';
import { LoginSanitizePipe } from './login-sanitize.pipe';
import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin/admin.component';
import { Login1Component } from './login1/login1.component';
import { FeedbackComponent } from './feedback/feedback.component';

import { DressService } from './dress.service';
import { ApiService } from './api.service';
import { ReceiptComponent } from './receipt/receipt.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import { TransactionService } from './transaction.service';

@NgModule({
  declarations: [
    AppComponent,
    Ch1Component,
    Ch2Component,
    MyDComponent,
    JegathCustomComponent,
    HighlightDirective,
    MyPipeComponent,
    JegathPipePipe,
    MylenPipe,
    GradePipe,
    TipsPipe,
    JegathPipeComponent,
    JegathFormComponent,
    ForgpassComponent,
    ReceiptComponent,
    MenComponent,
    WomenComponent,
    KidsComponent,
    PaymentComponent,
    RegSuccessComponent,
    WelcomeloginComponent,
    PaySuccessComponent,
    HomeComponent,
    ContactComponent,
    AddcartComponent,
    MainfrontComponent,
    AllComponent,
    LoginSanitizePipe,
    Login1Component,
    FeedbackComponent,
    TransactionHistoryComponent,
    
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    LoginComponent,
    RegisterComponent,
    CommonModule,
    AdminComponent,
    
    HttpClientModule
  ],
  providers: [LoginService ,  ApiService, DressService, TransactionService],
  bootstrap: [AppComponent]
})
export class AppModule { }
