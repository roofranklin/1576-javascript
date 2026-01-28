import { Component } from '@angular/core';
import { Cabecalho } from './cabecalho/cabecalho';
import { Rodape } from './rodape/rodape';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Cabecalho, Rodape, NgFor, NgIf, CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = 'Aumiau Store';
  produtos = [
    { nome: 'Ração para Gatos', preco: 120.50, url: 'https://cdn2.thecatapi.com/images/1fl.jpg', estoque: true },
    { nome: 'Brinquedo Mordedor', preco: 25.00, url: 'https://cdn2.thecatapi.com/images/56s.jpg', estoque: false },
    { nome: 'Cama para Gatos', preco: 80.99, url: 'https://cdn2.thecatapi.com/images/9a6.jpg', estoque: true },
    { nome: 'Shampoo Antipulgas', preco: 45.75, url: 'https://cdn2.thecatapi.com/images/b8a.jpg', estoque: true }
  ];
}
