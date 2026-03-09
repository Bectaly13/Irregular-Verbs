import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonButton, ViewWillEnter } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

import { DatabaseService, Verb } from 'src/app/services/database-service';

@Component({
  selector: 'app-learn',
  templateUrl: './learn.page.html',
  styleUrls: ['./learn.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonButton, CommonModule, FormsModule]
})
export class LearnPage implements ViewWillEnter {
  verbs: Verb[] = [];
  currentVerb!: Verb;

  // forme qui est affichée dès le départ
  fixedIndex = 0;

  // visibilité des 4 colonnes
  visible = [false,false,false,false];

  forms = ["bv","p","pp","t"];

  async ionViewWillEnter() {
    await this.getVerbs();
    this.pickVerb();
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

  pickVerb() {

    if(!this.verbs.length) return;

    const randomVerbIndex = Math.floor(Math.random() * this.verbs.length);
    this.currentVerb = this.verbs[randomVerbIndex];

    this.fixedIndex = Math.floor(Math.random() * 4);

    this.visible = [false,false,false,false];
    this.visible[this.fixedIndex] = true;
  }

  toggle(index: number) {

    if(index === this.fixedIndex) return;

    this.visible[index] = !this.visible[index];
  }

  getValue(index: number) {

    if(!this.currentVerb) return "";

    const key = this.forms[index] as keyof Verb;

    return this.currentVerb[key];
  }
}
