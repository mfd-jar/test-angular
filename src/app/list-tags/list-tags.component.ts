import { Component } from '@angular/core';
import { TagService } from '../services/tag.service';
import { Tag } from '../models/tag';

@Component({
  selector: 'app-list-tags',
  templateUrl: './list-tags.component.html',
  styleUrl: './list-tags.component.css'
})
export class ListTagsComponent {
  tagList!: Tag[];

  constructor(private tagService: TagService) { }

  ngOnInit(): void {
    this.loadTags();
  }

  loadTags(): void {
    this.tagService.findAllTags().subscribe(tags => {
      console.log(tags);
      this.tagList = tags as Tag[];
      console.log(this.tagList);
    });
  }

  deleteTag(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce tag ?')) {
      this.tagService.deleteTag(id).subscribe(() => {
        console.log(`Tag with id ${id} deleted successfully.`);
        this.tagList = this.tagList.filter(tag => tag.id !== id);
      });
    }
  }
}
