import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function imageUrlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    try {
      const url = new URL(control.value);
      return /\.(jpeg|jpg|png|gif|webp|svg)$/i.test(url.pathname)
        ? null
        : { imageUrl: true };
    } catch {
      return { imageUrl: true }
    }
  }
}