# CashFlow

Gelir ve gider takibi için geliştirilen **N-Layer** .NET backend projesi. Amaç; yarın özellik eklenirken, teknoloji değişirken veya yeni bir geliştirici katılırken geçişin kolay ve hatasız olmasıdır. Yapı **DRY** (Don't Repeat Yourself) ve katman ayrımına dayanır.

Frontend (Angular): `C:\kamp-frontend\northwind` — backend ile birlikte geliştirilir.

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
CashFlow.sln
├── Core              → Ortak çekirdek (repository, Result, ValidationTool, Aspect)
├── Entities          → Category, Transaction, DTO'lar
├── DataAccess        → I*Dal, Ef*Dal, CashFlowContext
├── Business          → I*Service, *Manager, Validators, Messages, AutofacBusinessModule
└── WebAPI            → HTTP API (controller / DI bağlantısı geliştirilecek)
```

**Bağımlılık yönü:**

`WebAPI → Business → DataAccess → Entities → Core`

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
dotnet build CashFlow.sln
```

Tek proje:

```bash
dotnet build Business/Business.csproj
```

---

## Veritabanı

Bağlantı bilgisi şu an `DataAccess/EntityFramework/Context` ve `WebAPI/appsettings.json` üzerinden yönetilir.

> Geliştirme sırasında bağlantı bilgilerini kaynağa gömmek yerine ileride `appsettings.json` / kullanıcı sırları tercih edilmelidir. Gerçek şifreleri public repo’ya koymayın.

Migration ve DB oluşturma adımları henüz dokümante / tamamlanmamış olabilir; WebAPI ayağa kalkınca netleştirilecektir.

---

## Geliştirme durumu

| Katman | Durum |
|--------|--------|
| Core | Hazır (repository, Result, validation/aspect altyapısı) |
| Entities | Category, Transaction, BalanceDto |
| DataAccess | Context + Ef DAL’lar |
| Business | Manager, validator, Messages, Autofac modülü |
| WebAPI | Solution’da; Business bağlantısı ve controller’lar sırada |
| Angular | Ayrı repo/klasör; API sonrası bağlanacak |

---

## Ek dokümanlar

| Dosya | İçerik |
|-------|--------|
| [PROJE_BILGI.md](PROJE_BILGI.md) | Projedeki İngilizce terimlerin Türkçe karşılıkları ve anlamları |
| [promptlar.md](promptlar.md) | Yeni AI ile çalışırken kullanılacak mimari / disiplin prompt’ları |

---

## Katkı / çalışma disiplini

1. Önce plan (hangi dosya, ne değişecek), sonra onay, sonra kod.
2. İş kuralı → Business; veri erişimi → DataAccess; ortak altyapı → Core.
3. Kullanıcı mesajları → `Messages`; hard-coded string tekrarlama.
4. Katmanları kirletme (Manager’da SQL, Controller’da iş kuralı yok).

Bu yapı, özellik eklerken ve teknoloji değiştirirken değişimin doğru katmanda kalmasını hedefler.
