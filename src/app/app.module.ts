import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { CadastroComponent } from "./cadastro/cadastro.component";
import { SucessoCadastroComponent } from "./sucesso-cadastro/sucesso-cadastro.component";
import { FormsModule } from "@angular/forms";
import { MensagemComponent } from "./components/mensagem/mensagem.component";
import { MaiorIdadeDirective } from "./directives/maior-idade.directive";
import { provideHttpClient } from "@angular/common/http";
import { ValidandoCepDirective } from "./directives/validando-cep.directive";

@NgModule({
  declarations: [
    AppComponent,
    CadastroComponent,
    SucessoCadastroComponent,
    MensagemComponent,
    MaiorIdadeDirective,
    ValidandoCepDirective,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
