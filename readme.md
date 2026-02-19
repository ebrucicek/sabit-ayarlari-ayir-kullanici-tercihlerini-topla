# Sabit Ayarları Ayır, Kullanıcı Tercihlerini Topla

### Açıklama
Bu örnek, bir **konfigürasyon objesinden sabit ayarları ayırırken**, kullanıcının tercihlerini **ayrı bir obje** olarak toplamanın yöntemini gösterir.

#### Özellikler
- `destructuring` kullanılarak `appName` ve `version` sabit değişkenler olarak ayrılır.
- `...userPreferences` ile geri kalan tüm alanlar **kullanıcı tercihleri** olarak yeni bir obje içinde toplanır.
- Böylece uygulama ayarları ile kullanıcı tercihleri **ayrı ayrı yönetilebilir**.
