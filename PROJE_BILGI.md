# CashFlow — Proje Bilgi Dosyası (Türkçe Karşılıklar ve Terimler)

Bu dosya, projede geçen İngilizce kelimelerin Türkçe karşılıklarını, bizim oluşturduğumuz değişken/sınıf adlarını ve teknik terimlerin anlamlarını tek yerde toplar.

---

## 1) Genel / mimari kelimeler

| İngilizce | Türkçe karşılık |
|-----------|-----------------|
| Core | Çekirdek (ortak, her projede kullanılabilir katman) |
| Entities | Varlıklar (veritabanı tablolarına karşılık gelen sınıflar) |
| DataAccess | Veri erişim katmanı |
| Business | İş katmanı (iş kuralları) |
| WebAPI | Web uygulama programlama arayüzü (HTTP API) |
| Abstract | Soyut (arayüzlerin tutulduğu klasör; projede `Apstract` yazımı da var) |
| Concrete | Somut (gerçek implementasyon sınıfları) |
| Interface | Arayüz |
| Class | Sınıf |
| Namespace | Ad alanı |
| Layer | Katman |
| Project | Proje |
| Solution | Çözüm (.sln) |
| Reference | Referans (proje/paket bağımlılığı) |
| Package | Paket (NuGet) |
| DRY (Don't Repeat Yourself) | Kendini tekrar etme |
| CRUD | Oluştur / Oku / Güncelle / Sil |
| Dependency Injection (DI) | Bağımlılık enjeksiyonu |
| Constructor | Kurucu metot |
| Method | Metot / yöntem |
| Property | Özellik |
| Variable | Değişken |
| Parameter | Parametre |
| Return | Dönüş / döndürmek |
| Private | Özel (sadece sınıf içinden erişilir) |
| Public | Herkese açık |
| Readonly | Salt okunur |
| Static | Statik |
| Generic | Genel (tip parametreli yapı) |
| Constraint | Kısıt |
| Filter | Filtre |
| Expression | İfade (LINQ filtresi vb.) |
| List | Liste |
| Collection | Koleksiyon |
| Navigation | Gezinme özelliği (ilişkili nesne) |

---

## 2) Domain (iş alanı) kelimeleri

| İngilizce | Türkçe karşılık |
|-----------|-----------------|
| CashFlow | Nakit akışı / gelir-gider |
| Category | Kategori |
| Transaction | İşlem (gelir veya gider kaydı) |
| Income | Gelir |
| Expense | Gider |
| Balance | Bakiye |
| TotalIncome | Toplam gelir |
| TotalExpense | Toplam gider |
| Amount | Tutar |
| Description | Açıklama |
| Type | Tip / tür |
| Name | Ad |
| Id | Kimlik numarası |
| CategoryId | Kategori kimliği |
| TransactionDate | İşlem tarihi |
| CreatedDate | Oluşturulma tarihi |
| IsActive | Aktif mi |
| DateRange | Tarih aralığı |
| StartDate | Başlangıç tarihi |
| EndDate | Bitiş tarihi |
| Summary | Özet |

---

## 3) Veri erişimi / EF kelimeleri

| İngilizce | Türkçe karşılık |
|-----------|-----------------|
| Repository | Depo (veri erişim soyutlaması) |
| Entity | Varlık |
| DbContext | Veritabanı bağlamı |
| DbSet | Tablo kümesi |
| Entity Framework (EF) | Microsoft’un ORM çerçevesi |
| ORM | Nesne-ilişkisel eşleme |
| SQL Server | Microsoft veritabanı ürünü |
| PostgreSQL / Npgsql | PostgreSQL veritabanı / .NET sürücüsü |
| Migration | Veritabanı şema göçü |
| Connection string | Bağlantı cümlesi |
| SaveChanges | Değişiklikleri kaydet |
| Add | Ekle |
| Update | Güncelle |
| Delete | Sil |
| Get | Getir (tek kayıt) |
| GetAll | Tümünü getir |
| GetById | Kimliğe göre getir |
| GetByType | Tipe göre getir |
| GetByCategoryId | Kategoriye göre getir |
| GetByDateRange | Tarih aralığına göre getir |

---

## 4) İş katmanı / sonuç / doğrulama kelimeleri

| İngilizce | Türkçe karşılık |
|-----------|-----------------|
| Service | Servis |
| Manager | Yönetici (servis implementasyonu) |
| Validator | Doğrulayıcı |
| Validation | Doğrulama |
| Business rule | İş kuralı |
| Success | Başarı |
| Error | Hata |
| Result | Sonuç |
| DataResult | Verili sonuç |
| Message | Mesaj |
| SuccessResult | Başarılı sonuç |
| ErrorResult | Hatalı sonuç |
| SuccessDataResult | Başarılı verili sonuç |
| ErrorDataResult | Hatalı verili sonuç |
| Aspect | Kesit (AOP ile metoda bağlanan davranış) |
| Interceptor | Yakalayıcı / araya giren |
| CrossCuttingConcerns | Yatay kesen kaygılar (log, validation vb.) |
| FluentValidation | Akıcı doğrulama kütüphanesi |
| Autofac | DI konteyneri |
| DynamicProxy | Dinamik vekil (AOP için) |

---

## 5) Bizim oluşturduğumuz sınıflar ve değişkenler

### 5.1 Entity / DTO özellikleri

**Category**

| Değişken / özellik | Türkçe anlamı |
|--------------------|---------------|
| `Id` | Kategori kimliği |
| `Name` | Kategori adı |
| `Type` | Kategori tipi (`Income` / `Expense`) |
| `IsActive` | Kategori aktif mi |
| `Transactions` | Bu kategoriye bağlı işlemler |

**Transaction**

| Değişken / özellik | Türkçe anlamı |
|--------------------|---------------|
| `Id` | İşlem kimliği |
| `CategoryId` | Bağlı olduğu kategori kimliği |
| `Type` | İşlem tipi (`Income` / `Expense`) |
| `Amount` | Tutar |
| `TransactionDate` | İşlemin yapıldığı tarih |
| `Description` | Açıklama |
| `CreatedDate` | Kaydın sisteme eklenme tarihi |
| `Category` | İlişkili kategori nesnesi |

**BalanceDto**

| Değişken / özellik | Türkçe anlamı |
|--------------------|---------------|
| `TotalIncome` | Toplam gelir |
| `TotalExpense` | Toplam gider |
| `Balance` | Kalan bakiye (gelir − gider) |

### 5.2 Business sınıfları ve alanlar

| Ad | Türkçe karşılık / rolü |
|----|------------------------|
| `ICategoryService` | Kategori servis arayüzü |
| `ITransactionService` | İşlem servis arayüzü |
| `CategoryManager` | Kategori iş kurallarını yöneten sınıf |
| `TransactionManager` | İşlem iş kurallarını yöneten sınıf |
| `CategoryValidator` | Kategori doğrulayıcısı |
| `TransactionValidator` | İşlem doğrulayıcısı |
| `_categoryDal` | Kategori veri erişim bağımlılığı |
| `_transactionDal` | İşlem veri erişim bağımlılığı |
| `categoryRule` | Kategori kontrolü sonucu |
| `amountRule` | Tutar limiti kontrolü sonucu |
| `ruleResult` | İş kuralı sonucu |
| `allTransactions` | Tüm işlemler listesi |
| `totalIncome` | Toplam gelir (hesaplanan) |
| `totalExpense` | Toplam gider (hesaplanan) |
| `summary` | Bakiye özeti nesnesi |
| `excludeCategoryId` | İsim kontrolünde hariç tutulacak kategori Id |
| `categoryName` | Kontrol edilen kategori adı |
| `categoryId` | Kategori kimliği parametresi |
| `transactionId` | İşlem kimliği parametresi |
| `startDate` / `endDate` | Filtre başlangıç / bitiş tarihi |
| `type` | Tip parametresi (`Income` / `Expense`) |

### 5.3 DataAccess sınıfları

| Ad | Türkçe karşılık / rolü |
|----|------------------------|
| `ICategoryDal` | Kategori veri erişim arayüzü |
| `ITransactionDal` | İşlem veri erişim arayüzü |
| `EfCategoryDal` | EF ile kategori veri erişimi |
| `EfTransactionDal` | EF ile işlem veri erişimi |
| `CashFlowContext` | CashFlow veritabanı bağlamı |
| `Categories` | Kategoriler DbSet’i |
| `Transactions` | İşlemler DbSet’i |

### 5.4 Core sınıfları (ortak altyapı)

| Ad | Türkçe karşılık / rolü |
|----|------------------------|
| `IEntity` | Veritabanı varlığı işaretleyici arayüz |
| `IDto` | DTO işaretleyici arayüz |
| `IEntityRepository<T>` | Genel varlık deposu arayüzü |
| `EfEntityRepositoryBase<TEntity, TContext>` | EF tabanlı genel depo tabanı |
| `IResult` | İşlem sonucu arayüzü |
| `IDataResult<T>` | Veri taşıyan sonuç arayüzü |
| `Result` | Sonuç temel sınıfı |
| `DataResult<T>` | Verili sonuç temel sınıfı |
| `SuccessResult` | Başarılı sonuç |
| `ErrorResult` | Hatalı sonuç |
| `SuccessDataResult<T>` | Başarılı + veri |
| `ErrorDataResult<T>` | Hatalı + veri |
| `ValidationTool` | Doğrulama yardımcı aracı |
| `ValidationAspect` | Doğrulamayı AOP ile uygulayan kesit |
| `MethodInterception` | Metot yakalama tabanı |
| `AspectInterceptorSelector` | Hangi aspect’lerin uygulanacağını seçen sınıf |

### 5.5 Önemli metot adları

| Metot | Türkçe anlamı |
|-------|---------------|
| `Add` | Ekle |
| `Update` | Güncelle |
| `Delete` | Sil |
| `GetAll` | Tümünü getir |
| `Get` | Filtreye göre tek kayıt getir |
| `GetById` | Id ile getir |
| `GetByType` | Tip ile getir (gelir/gider) |
| `GetByCategoryId` | Kategori ile getir |
| `GetByDateRange` | Tarih aralığı ile getir |
| `GetBalanceSummary` | Gelir/gider/bakiye özetini getir |
| `CheckIfCategoryNameExists` | Aynı isimde kategori var mı kontrol et |
| `CheckCategoryForTransaction` | İşlem için kategori uygun mu kontrol et |
| `CheckIfAmountExceedsLimit` | Tutar limiti aşıldı mı kontrol et |
| `Validate` | Doğrula |

---

## 6) Kullanılan terimlerin anlamları (ayrı bölüm)

Bu bölüm kelime çevirisi değil; **ne işe yaradığını** anlatır.

### Katmanlar

- **Core:** Başka projelere de taşınabilecek ortak altyapı. Repository, Result, ValidationTool, Aspect burada. Bu katman diğer projelere bağımlı olmamalıdır.
- **Entities:** Veritabanı tablolarına karşılık gelen sınıflar (`Category`, `Transaction`) ve taşınabilir veri nesneleri (`BalanceDto`).
- **DataAccess:** Veritabanına nasıl ulaşıldığı. DAL arayüzleri + EF implementasyonları.
- **Business:** İş kuralları. “Aynı isimde kategori olmasın”, “tutar limiti”, “kategori tipi uyumu” burada yazılır.
- **WebAPI:** Dış dünyaya HTTP endpoint açan katman (henüz proje servislerine bağlanmadı).

### Temel tasarım terimleri

- **Interface (`I...`):** Sözleşme. “Ne yapılacak”ı söyler; “nasıl yapılacak”ı söylemez. Örn. `ICategoryService`.
- **Manager:** Service arayüzünün somut hali. İş kurallarını uygular, DAL’ı çağırır.
- **DAL (Data Access Layer):** Veri erişim arayüzü/sınıfı. Örn. `ICategoryDal`, `EfCategoryDal`.
- **Repository:** CRUD işlemlerini soyutlayan kalıp. Core’daki `IEntityRepository` her entity için tekrar yazmamayı sağlar (DRY).
- **DTO (Data Transfer Object):** Taşıma nesnesi. Tablo birebir olmak zorunda değil. `BalanceDto` özet hesap için kullanılır.
- **IEntity / IDto:** İşaretleyici arayüzler. `IEntity` = DB varlığı, `IDto` = transfer nesnesi.

### Result (sonuç) deseni

- **IResult:** İşlem başarılı mı + mesaj. Veri taşımaz.
- **IDataResult\<T\>:** Başarı + mesaj + `Data` (asıl veri).
- **Success\*** / **Error\*:** Başarılı veya başarısız sonuç üretmek için hazır sınıflar.
- **Neden var?** Controller/UI’ya exception fırlatmak yerine anlaşılır mesaj döndürmek için.

### Validation (doğrulama)

- **FluentValidation:** Alan kurallarını okunaklı yazmaya yarayan kütüphane (`NotEmpty`, `GreaterThan` vb.).
- **ValidationTool:** Validator’ı çalıştırır; kural bozulursa `ValidationException` fırlatır.
- **ValidationAspect:** Aynı doğrulamayı Autofac AOP ile metoda attribute olarak bağlamak içindir (henüz DI kurulunca kullanılacak).
- **Business rule (iş kuralı):** Validator’dan farklı olarak domain mantığıdır (örn. kategori tipi uyumu, isim tekrarı, tutar limiti).

### EF / veri

- **DbContext (`CashFlowContext`):** EF’nin veritabanı kapısı. Hangi tabloların olduğunu bilir.
- **DbSet:** Bir tabloyu temsil eden koleksiyon.
- **ORM:** C# nesnelerini tablolara eşler; SQL’i büyük ölçüde framework yazar.

### AOP / DI (Core’da hazır, kullanım yolu açık)

- **DI:** `new CategoryManager(...)` elle yazmak yerine bağımlılıkların dışarıdan verilmesi.
- **Autofac:** DI konteyneri.
- **Aspect / Interceptor:** Metot çalışmadan önce/sonra ekstra iş (validation, log, cache) yapmak.

### Domain değerleri

- **Income:** Gelir kaydı / gelir kategorisi.
- **Expense:** Gider kaydı / gider kategorisi.
- **Balance:** `TotalIncome - TotalExpense`.
- **IsActive:** Pasif kategoriye yeni işlem bağlanmaması için kullanılır.

---

## 7) Kısa akış (ne nerede)

1. İstek gelir (ileride WebAPI).
2. **Business Manager** validation + iş kurallarını uygular.
3. Gerekirse **Result** ile hata mesajı döner.
4. Uygunsa **DAL** (`Ef*Dal` → `EfEntityRepositoryBase`) veritabanına yazar/okur.
5. Ortak parçalar (**Core**) her projede yeniden kullanılabilir.

---

*Son güncelleme: Business katmanı (Category/Transaction manager, BalanceDto, GetByType, GetBalanceSummary) tamamlandıktan sonra.*
