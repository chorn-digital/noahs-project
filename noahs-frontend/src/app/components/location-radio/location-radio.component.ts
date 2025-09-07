import {Component} from '@angular/core';
import {ThemePalette} from "@angular/material/core";
import {MatProgressBarModule, ProgressBarMode} from "@angular/material/progress-bar";
import {MatCardModule} from "@angular/material/card";
import {MatRadioModule} from "@angular/material/radio";
import {FormsModule} from "@angular/forms";
import {NgForOf, NgIf} from "@angular/common";
import {MatSliderModule} from "@angular/material/slider";
import {IMAGES} from "../../data/IMAGES";
import {LOCATIONS} from "../../data/LOCATIONS";

@Component({
  selector: 'app-location-radio',
  templateUrl: './location-radio.component.html',
  styleUrls: ['./location-radio.component.scss'],
  standalone: true,
  imports: [
    MatCardModule,
    MatRadioModule,
    FormsModule,
    NgIf,
    MatSliderModule,
    MatProgressBarModule,
    NgForOf,
  ],
})
export class LocationRadioComponent {
  color: ThemePalette = 'primary';
  mode: ProgressBarMode = 'determinate';
  value = 50;
  bufferValue = 75;
  images = IMAGES
  locations = LOCATIONS
}
