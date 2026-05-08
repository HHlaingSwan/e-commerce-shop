import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyFavourite } from './my-favourite';

describe('MyFavourite', () => {
  let component: MyFavourite;
  let fixture: ComponentFixture<MyFavourite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyFavourite],
    }).compileComponents();

    fixture = TestBed.createComponent(MyFavourite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
