export class User {
  constructor(id, name, email, role = 'customer') {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role; 
  }
}
