import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-update-tag',
  templateUrl: './update-tag.component.html',
  styleUrl: './update-tag.component.css'
})
export class UpdateTagComponent {
  statusList: string[] = ['active', 'inactive'];
  colors: string[] = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
  tagId: number = 0;

  tag: Tag = {
    id: 0,
    name: '',
    description: '',
    color: '',
    status: 'active',
    created_at: new Date().toISOString().split('T')[0]
  };

  tagForm!: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private tagService: TagService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.tagId = params['id'];
      this.loadTag();
    });

    this.tagForm = new FormGroup({
      name: new FormControl(this.tag.name, [Validators.required, Validators.minLength(3)]),
      description: new FormControl(this.tag.description),
      color: new FormControl(this.tag.color),
      status: new FormControl(this.tag.status, Validators.required)
    });
  }

  loadTag() {
    this.tagService.findTagById(this.tagId).subscribe(
      (data: Tag) => {
        this.tag = data;
        this.updateForm();
      },
      (error) => {
        console.error("Error loading tag:", error);
      }
    );
  }

  updateForm() {
    this.tagForm.patchValue({
      name: this.tag.name,
      description: this.tag.description,
      color: this.tag.color,
      status: this.tag.status
    });
  }

  get name() {
    return this.tagForm.get('name');
  }

  get status() {
    return this.tagForm.get('status');
  }

  updateTag() {
    console.log("Tag Updated:", this.tagForm.value);
    this.tagService.updateTag(this.tagId, this.tagForm.value).subscribe(
      (data: Tag) => {
        console.log("Tag updated successfully:", data);
        this.router.navigate(['/tag/list']);
      },
      (error) => {
        console.error("Error updating tag:", error);
      }
    );
  }
}
