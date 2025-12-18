import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-tag',
  templateUrl: './add-tag.component.html',
  styleUrl: './add-tag.component.css'
})
export class AddTagComponent {
  statusList: string[] = ['active', 'inactive'];
  colors: string[] = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

  tag: Tag = {
    id: 0,
    name: '',
    description: '',
    color: '',
    status: 'active',
    created_at: new Date().toISOString().split('T')[0]
  };

  tagForm!: FormGroup;

  constructor(private router: Router, private tagService: TagService) { }

  ngOnInit() {
    this.tagForm = new FormGroup({
      name: new FormControl(this.tag.name, [Validators.required, Validators.minLength(3)]),
      description: new FormControl(this.tag.description),
      color: new FormControl(this.tag.color),
      status: new FormControl(this.tag.status, Validators.required)
    });
  }

  get name() {
    return this.tagForm.get('name');
  }

  get status() {
    return this.tagForm.get('status');
  }

  addTag() {
    console.log("Tag Added:", this.tagForm.value);
    this.tagService.createTag(this.tagForm.value).subscribe(
      (data: any) => {
        console.log("Tag created successfully:", data);
        this.router.navigate(['/tag/list']);
      },
      (error) => {
        console.error("Error creating tag:", error);
      }
    );
  }
}
