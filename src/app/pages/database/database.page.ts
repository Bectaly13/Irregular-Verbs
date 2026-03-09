import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonItem, IonList, IonInput, IonButton, ViewWillEnter} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

import { DatabaseService, Verb } from 'src/app/services/database-service';

@Component({
  selector: 'app-database',
  templateUrl: './database.page.html',
  styleUrls: ['./database.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonItem, IonList, IonInput, IonButton, CommonModule, FormsModule]
})
export class DatabasePage implements ViewWillEnter {
  verbs: Verb[] = [];

  newVerb: Verb = {
    bv: "",
    p: "",
    pp: "",
    t: ""
  };

  async ionViewWillEnter() {
    await this.getVerbs();
  }

  constructor(
    private database: DatabaseService,
    private router: Router
  ) { }

  async getVerbs() {
    this.verbs = await this.database.getTable("verbs");
  }

  goToHome() {
    this.router.navigate(["home"]);
  }

  async save() {
    this.verbs.sort((a,b) => a.bv.localeCompare(b.bv));
    await this.database.updateTable("verbs", this.verbs);
  }

  async addVerb() {

    if(!this.newVerb.bv || !this.newVerb.p || !this.newVerb.pp || !this.newVerb.t) return;

    this.verbs.push({...this.newVerb});

    this.newVerb = {
      bv: "",
      p: "",
      pp: "",
      t: ""
    };

    await this.save();
  }

  async deleteVerb(index: number) {
    this.verbs.splice(index, 1);
    await this.save();
  }

  async updateVerb() {
    await this.save();
  }
}
