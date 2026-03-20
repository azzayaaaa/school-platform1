class UserDTO {
  constructor(user) {
    this.id = user.id;
    this.email = user.email;
    this.role = user.role;
    this.createdAt = user.createdAt;
  }
}

module.exports = UserDTO;