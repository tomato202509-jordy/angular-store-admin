import { ValidationErrors } from "@angular/forms";

export enum ProductField {
  title = "Title",
  price = "Price",
  description = "Description",
  category = "Category",
  image = "Image"
}
// the user field below is only for example, i wanted to create this utility to be usable by more than 1 components and also different domains. 
// e.g. user form, product forms and cart forms may use it
export enum UserField {
  address = "Address",
  email = "Email",
  username = "Username",
  password = "Password",
  name = "Name",
  phone = "Phone"
}

export function getFieldErrorMessage(field: ProductField | UserField, errors: ValidationErrors) {
  let errorMsg = "";
  switch (Object.keys(errors)[0]) {
    case "required":
      errorMsg = "is required."
      break;
    case "minlength":
      errorMsg = `must be at least ${errors["minlength"]["requiredLength"]} characters.`
      break;
    case "imageUrl":
      errorMsg = "must be a valid image url.";
      break;
    case "min":
      errorMsg = `should be at least ${errors["min"]["min"]}.`;
      break;
    default:
      break;
  }

  return `${field} ${errorMsg}`;
}

export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}