```mermaid
erDiagram
  USER {
    int id PK
    string name
    string email
    string password
  }
  Instuments {
    int user_id FK
    string instument_id FK
    int id PK
  }
  user_instument_connection {
    int user_id
    string instument_id
  }
  City {
    int id PK
    string name
  }
  media {
    int id PK
    string type_id FK
    string link
  }
  media_type {
    int id PK
    string name
  }
  Profile {
    int id PK
    string media
    int city_id FK
  }
  profile_media_connection {
    int id PK
    string media_id FK
    string profile_id FK
  }
  user_instument_connection ||--o{ USER : ""
  user_instument_connection ||--o{ Instuments : ""
  Profile ||--|| City : ""
  media ||--o{ media_type : ""
  Profile ||--o{ profile_media_connection : ""
  media ||--o{ profile_media_connection : ""
  Profile ||--o{ USER : ""
```
