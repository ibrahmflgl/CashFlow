namespace Business.Constants
{
    public static class Messages
    {
        public static string CategoryAdded = "Kategori başarıyla eklendi.";
        public static string CategoryUpdated = "Kategori başarıyla güncellendi.";
        public static string CategoryDeleted = "Kategori silindi.";
        public static string CategoriesListed = "Kategoriler listelendi.";
        public static string CategoriesListedByType = "Kategoriler tipe göre listelendi.";
        public static string CategoryNameAlreadyExists = "Bu isimde bir kategori zaten mevcut.";

        public static string TransactionAdded = "İşlem başarıyla kaydedildi.";
        public static string TransactionUpdated = "İşlem güncellendi.";
        public static string TransactionDeleted = "İşlem silindi.";
        public static string TransactionsListed = "İşlemler listelendi.";
        public static string TransactionsListedByType = "İşlemler tipe göre listelendi.";
        public static string TransactionsListedByCategory = "İşlemler kategoriye göre listelendi.";
        public static string TransactionsListedByDateRange = "İşlemler tarih aralığına göre listelendi.";
        public static string BalanceSummaryCalculated = "Bakiye özeti hesaplandı.";

        public static string CategoryNotFound = "Seçilen kategori bulunamadı.";
        public static string CategoryNotActive = "Seçilen kategori aktif değil.";
        public static string CategoryTypeMismatch = "İşlem tipi ile kategori tipi uyuşmuyor.";
        public static string AmountExceedsLimit = "Tek seferde 1.000.000 TL'den fazla işlem yapılamaz.";

        public static string MonthlySummaryCalculated = "Aylık gelir-gider özeti hesaplandı.";

        public static string UserRegistered = "Kayıt başarılı.";
        public static string UserAlreadyExists = "Bu e-posta ile kayıtlı bir kullanıcı zaten var.";
        public static string UserNotFound = "Kullanıcı bulunamadı.";
        public static string UserPassive = "Kullanıcı hesabı pasif.";
        public static string PasswordError = "Şifre hatalı.";
        public static string SuccessfulLogin = "Giriş başarılı.";
        public static string AccessTokenCreated = "Token oluşturuldu.";
    }
}
