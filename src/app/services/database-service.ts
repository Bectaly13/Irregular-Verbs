import { Injectable } from '@angular/core';

import { StorageService } from './storage-service';

export interface Verb {
  bv: string;
  p: string;
  pp: string;
  t: string
}

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  db: any = {
    verbs: [
      {bv: "BE", p: "WAS / WERE", pp: "BEEN", t: "ÊTRE"},
      {bv: "BEGIN", p: "BEGAN", pp: "BEGUN", t: "COMMENCER"},
      {bv: "BUILD", p: "BUILT", pp: "BUILT", t: "CONSTRUIRE"},
      {bv: "BUY", p: "BOUGHT", pp: "BOUGHT", t: "ACHETER"},
      {bv: "CHOOSE", p: "CHOSE", pp: "CHOSEN", t: "CHOISIR"},
      {bv: "COME", p: "CAME", pp: "COME", t: "VENIR"},
      {bv: "DO", p: "DID", pp: "DONE", t: "FAIRE"},
      {bv: "DRIVE", p: "DROVE", pp: "DRIVEN", t: "CONDUIRE"},
      {bv: "EAT", p: "ATE", pp: "EATEN", t: "MANGER"},
      {bv: "FALL", p: "FELL", pp: "FALLEN", t: "TOMBER"},
      {bv: "FEED", p: "FED", pp: "FED", t: "NOURRIR"},
      {bv: "FIGHT", p: "FOUGHT", pp: "FOUGHT", t: "SE BATTRE"},
      {bv: "FIND", p: "FOUND", pp: "FOUND", t: "TROUVER"},
      {bv: "GET", p: "GOT", pp: "GOT", t: "OBTENIR / RECEVOIR"},
      {bv: "GIVE", p: "GAVE", pp: "GIVEN", t: "DONNER"},
      {bv: "GO", p: "WENT", pp: "GONE", t: "ALLER"},
      {bv: "GROW", p: "GREW", pp: "GROWN", t: "GRANDIR"},
      {bv: "HAVE", p: "HAD", pp: "HAD", t: "AVOIR"},
      {bv: "KNOW", p: "KNEW", pp: "KNOWN", t: "SAVOIR"},
      {bv: "LEARN", p: "LEARNT", pp: "LEARNT", t: "APPRENDRE"},
      {bv: "LEAVE", p: "LEFT", pp: "LEFT", t: "PARTIR / QUITTER"},
      {bv: "MAKE", p: "MADE", pp: "MADE", t: "FAIRE / FABRIQUER"},
      {bv: "MEET", p: "MET", pp: "MET", t: "RENCONTRER"},
      {bv: "READ", p: "READ", pp: "READ", t: "LIRE"},
      {bv: "RIDE", p: "RODE", pp: "RIDDEN", t: "FAIRE DU CHEVAL / VÉLO"},
      {bv: "RUN", p: "RAN", pp: "RUN", t: "COURIR"},
      {bv: "SAY", p: "SAID", pp: "SAID", t: "DIRE"},
      {bv: "SEE", p: "SAW", pp: "SEEN", t: "VOIR"},
      {bv: "SEND", p: "SENT", pp: "SENT", t: "ENVOYER"},
      {bv: "SHINE", p: "SHONE", pp: "SHONE", t: "BRILLER"},
      {bv: "SIT", p: "SAT", pp: "SAT", t: "S’ASSEOIR"},
      {bv: "SLEEP", p: "SLEPT", pp: "SLEPT", t: "DORMIR"},
      {bv: "SPEAK", p: "SPOKE", pp: "SPOKEN", t: "PARLER"},
      {bv: "SPELL", p: "SPELT", pp: "SPELT", t: "ÉPELER"},
      {bv: "SPEND", p: "SPENT", pp: "SPENT", t: "DÉPENSER"},
      {bv: "TAKE", p: "TOOK", pp: "TAKEN", t: "PRENDRE"},
      {bv: "TEACH", p: "TAUGHT", pp: "TAUGHT", t: "ENSEIGNER"},
      {bv: "UNDERSTAND", p: "UNDERSTOOD", pp: "UNDERSTOOD", t: "COMPRENDRE"},
      {bv: "WAKE UP", p: "WOKE UP", pp: "WOKEN UP", t: "SE RÉVEILLER"},
      {bv: "WEAR", p: "WORE", pp: "WORN", t: "PORTER (UN VÊTEMENT)"},
      {bv: "WIN", p: "WON", pp: "WON", t: "GAGNER"},
      {bv: "WRITE", p: "WROTE", pp: "WRITTEN", t: "ÉCRIRE"}
    ]
  };

  constructor(
    private storage: StorageService
  ) { }

  async get() {
    return await this.storage.get("db") || this.db;
  }

  async update(db: any) {
    await this.storage.set("db", db);
  }

  async updateTable(tableName: string, table: any) {
    let db = await this.get();
    db[tableName] = table;
    await this.update(db);
  }

  async getTable(tableName: string) {
    let db = await this.get();
    return db[tableName];
  }
}
