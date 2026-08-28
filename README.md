# CashFlow

Gelir ve gider takibi için geliştirilen **N-Layer** .NET backend projesi. Amaç; yarın özellik eklenirken, teknoloji değişirken veya yeni bir geliştirici katılırken geçişin kolay ve hatasız olmasıdır. Yapı **DRY** (Don't Repeat Yourself) ve katman ayrımına dayanır.

Frontend (Angular): `Frontend/northwind` — backend ile birlikte geliştirilir.

---

## Özellikler (hedef)

- Gelir kaydı ekleme, listeleme, güncelleme, silme
- Gider kaydı ekleme, listeleme, güncelleme, silme
- Gelir / gider kategorilerini yönetme
- Kayıtları tarih aralığına göre filtreleme
- Kayıtları kategoriye göre filtreleme
- Toplam gelir, toplam gider ve kalan bakiye hesaplama
- Form / iş kurallarında temel doğrulama
- Hatalı işlemlerde anlaşılır mesaj dönme (`IResult` + `Messages`)

---

## Teknolojiler

| Alan | Teknoloji |
|------|-----------|
| Runtime | .NET 8 |
| ORM | Entity Framework Core |
| Veritabanı | PostgreSQL (Npgsql) — `CashFlowContext` |
| DI / AOP | Autofac, Castle DynamicProxy |
| Validation | FluentValidation |
| API | ASP.NET Core Web API + Swagger |
| Frontend | Angular 17 (ayrı klasör) |

---

## Solution yapısı

```
CashFlow
├── Backend
│   ├── CashFlow.sln
│   ├── Core              → Ortak çekirdek
│   ├── Entities          → Category, Transaction, User ve DTO'lar
│   ├── DataAccess        → DAL sınıfları, CashFlowContext ve Migrations
│   ├── Business          → Manager, validator, Messages ve Autofac
│   └── WebAPI            → HTTP API, JWT ve controller'lar
└── Frontend
    └── northwind         → Angular kullanıcı arayüzü
```

**Bağımlılık yönü:**

`Backend/WebAPI → Backend/Business → Backend/DataAccess → Backend/Entities → Backend/Core`

`Core` başka projelere referans vermez; her projede taşınabilir ortak katmandır.

---

## Domain modeli (özet)

| Varlık | Açıklama |
|--------|----------|
| `Category` | Gelir/gider kategorisi (`Type`: `Income` / `Expense`) |
| `Transaction` | Gelir veya gider kaydı (tutar, tarih, kategori, açıklama) |
| `BalanceDto` | `TotalIncome`, `TotalExpense`, `Balance` |

---

## Business katmanı (mevcut)

- `CategoryManager` / `TransactionManager`
- `Business/Constants/Messages.cs` — sabit mesajlar
- `Business/DependencyResolvers/Autofac/AutofacBusinessModule.cs` — DI kayıtları
- FluentValidation: `CategoryValidator`, `TransactionValidator`
- İş kuralları: kategori isim tekrarı, tutar limiti, kategori varlık/aktiflik/tip uyumu

---

## Derleme

```bash
dotnet build Backend/CashFlow.sln
```

Angular frontend'i çalıştırmak için:

```bash
cd Frontend/northwind
npm install
ng serve
```

Backend geliştirme ayarları için `Backend/WebAPI/appsettings.Development.example.json`
dosyasını `appsettings.Development.json` adıyla kopylayıp PostgreSQL parolasını
ve JWT anahtarını yerel olarak doldurun.

Tek proje:

```bash
dotnet build Backend/Business/Business.csproj
```

---

## Veritabanı

Bağlantı bilgisi `Backend/DataAccess/EntityFramework/Context` ve
`Backend/WebAPI/appsettings.Development.json` üzerinden yönetilir.

> Geliştirme sırasında bağlantı bilgilerini kaynağa gömmek yerine ileride `appsettings.json` / kullanıcı sırları tercih edilmelidir. Gerçek şifreleri public repo’ya koymayın.

Migration dosyaları `Backend/DataAccess/Migrations` klasöründe bulunur.

Yerel geliştirme için `Backend/WebAPI/appsettings.Development.example.json`
dosyası `appsettings.Development.json` adıyla kopyalanmalı ve yerel bilgiler
bu dosyaya yazılmalıdır. Bu dosya Git tarafından izlenmez.

```bash
dotnet ef database update \
  --project Backend/DataAccess \
  --startup-project Backend/WebAPI
```

---

## Geliştirme durumu

| Katman | Durum |
|--------|--------|
| Core | Repository, Result, validation/aspect ve güvenlik altyapısı |
| Entities | Category, Transaction, User ve DTO'lar |
| DataAccess | Context, EF repository'leri ve migration'lar |
| Business | Manager, auth, validator, Messages ve Autofac |
| WebAPI | JWT destekli controller'lar ve Swagger |
| Angular | Dashboard, auth, işlem/kategori ekranları ve grafik |

---

## Ek dokümanlar

| Dosya | İçerik |
|-------|--------|
| [PROJE_BILGI.md](PROJE_BILGI.md) | Projedeki İngilizce terimlerin Türkçe karşılıkları ve anlamları |
| [promptlar.md](promptlar.md) | Yeni AI ile çalışırken kullanılacak mimari / disiplin prompt’ları |

---

## Katkı / çalışma disiplini

1. Önce plan (hangi dosya, ne değişecek), sonra kod.
2. İş kuralı → Business; veri erişimi → DataAccess; ortak altyapı → Core.
3. Kullanıcı mesajları → `Messages`; hard-coded string tekrarlama.
4. Katmanları kirletme (Manager’da SQL, Controller’da iş kuralı yok).

Bu yapı, özellik eklerken ve teknoloji değiştirirken değişimin doğru katmanda kalmasını hedefler.
