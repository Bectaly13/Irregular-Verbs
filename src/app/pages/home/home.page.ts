import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, ViewWillEnter } from '@ionic/angular/standalone';

import { HomeButtonComponent } from 'src/app/components/home-button/home-button.component';

import { DatabaseService } from 'src/app/services/database-service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HomeButtonComponent]
})
export class HomePage implements ViewWillEnter {

  async ionViewWillEnter() {
    await this.initStorage();
  }

  constructor(
    private database: DatabaseService
  ) { }

  async initStorage() {
    await this.database.update(await this.database.get());
  }
}
