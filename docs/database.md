```erDiagram
  USERS {
    int id PK
    varchar name
    varchar email UK
    varchar password_hash
    timestamp created_at
  }
  PROFILES {
    int id PK
    int user_id FK
    int city_id FK
    text bio
    timestamp updated_at
  }
  CITIES {
    int id PK
    varchar name
    varchar country
  }
  INSTRUMENTS {
    int id PK
    varchar name UK
  }
  USER_INSTRUMENTS {
    int user_id PK, FK
    int instrument_id PK, FK
    varchar skill_level
  }
  BANDS {
    int id PK
    int created_by FK
    int city_id FK
    varchar name
    text description
    timestamp created_at
  }
  BAND_MEMBERSHIPS {
    int user_id PK, FK
    int band_id PK, FK
    varchar role
    varchar status
    timestamp created_at
  }
  BAND_INSTRUMENTS {
    int band_id PK, FK
    int instrument_id PK, FK
    varchar required_skill_level
    boolean is_recruiting
  }
  GENRES {
    int id PK
    varchar name UK
  }
  BAND_GENRES {
    int band_id PK, FK
    int genre_id PK, FK
  }
  MEDIA {
    int id PK
    int media_type_id FK
    varchar url
    timestamp created_at
  }
  MEDIA_TYPES {
    int id PK
    varchar name UK
  }
  PROFILE_MEDIA {
    int profile_id PK, FK
    int media_id PK, FK
  }
  BAND_MEDIA {
    int band_id PK, FK
    int media_id PK, FK
  }
  USERS ||--|| PROFILES : has
  CITIES ||--o{ PROFILES : located_in
  USERS ||--o{ USER_INSTRUMENTS : plays
  INSTRUMENTS ||--o{ USER_INSTRUMENTS : played_by
  USERS ||--o{ BANDS : creates
  CITIES ||--o{ BANDS : located_in
  USERS ||--o{ BAND_MEMBERSHIPS : applies
  BANDS ||--o{ BAND_MEMBERSHIPS : receives
  BANDS ||--o{ BAND_INSTRUMENTS : searches_for
  INSTRUMENTS ||--o{ BAND_INSTRUMENTS : requested
  BANDS ||--o{ BAND_GENRES : has
  GENRES ||--o{ BAND_GENRES : belongs_to
  MEDIA_TYPES ||--o{ MEDIA : categorizes
  PROFILES ||--o{ PROFILE_MEDIA : has
  MEDIA ||--o{ PROFILE_MEDIA : attached_to
  BANDS ||--o{ BAND_MEDIA : has
  MEDIA ||--o{ BAND_MEDIA : attached_to
```