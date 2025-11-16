import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Icon from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  const products = [
    {
      name: "Сыр Камамбер",
      description: "Нежный сыр с белой плесенью, созревает 3 недели",
      price: "450₽",
      category: "Сыр"
    },
    {
      name: "Моцарелла",
      description: "Свежий итальянский сыр для салатов и пиццы",
      price: "320₽",
      category: "Сыр"
    },
    {
      name: "Чеддер выдержанный",
      description: "Классический английский сыр 6 месяцев выдержки",
      price: "520₽",
      category: "Сыр"
    },
    {
      name: "Зефир ванильный",
      description: "Воздушный домашний зефир на агаре",
      price: "280₽",
      category: "Сладости"
    },
    {
      name: "Пастила яблочная",
      description: "Натуральная пастила из антоновки",
      price: "350₽",
      category: "Сладости"
    },
    {
      name: "Трюфели шоколадные",
      description: "Ручная работа, бельгийский шоколад",
      price: "420₽",
      category: "Сладости"
    }
  ];

  const reviews = [
    {
      name: "Анна Петрова",
      text: "Камамбер просто восхитителен! Никогда не думала, что домашний сыр может быть таким вкусным.",
      rating: 5
    },
    {
      name: "Дмитрий Иванов",
      text: "Участвую в совместных закупках уже полгода. Качество продуктов всегда на высоте, цены справедливые.",
      rating: 5
    },
    {
      name: "Мария Соколова",
      text: "Зефир — это что-то невероятное! Дети в восторге, а я спокойна, что даю им натуральный продукт.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-4xl">🧀</span>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Домашняя Сыроварня</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#products" className="text-foreground hover:text-primary transition-colors">Ассортимент</a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">О нас</a>
            <a href="#zakupki" className="text-foreground hover:text-primary transition-colors">Закупки</a>
            <a href="#reviews" className="text-foreground hover:text-primary transition-colors">Отзывы</a>
            <a href="#contacts" className="text-foreground hover:text-primary transition-colors">Контакты</a>
          </nav>
          <Button className="md:hidden" variant="ghost" size="icon">
            <Icon name="Menu" size={24} />
          </Button>
        </div>
      </header>

      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge className="bg-primary/10 text-primary border-primary/20">100% натуральные продукты</Badge>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Крафтовый сыр и сладости
                <span className="block text-primary">с душой и любовью</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Создаём настоящий домашний сыр по традиционным рецептам. 
                Каждая головка — это результат кропотливой работы и заботы о качестве.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gap-2">
                  <Icon name="ShoppingCart" size={20} />
                  Посмотреть ассортимент
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <Icon name="Users" size={20} />
                  Совместные закупки
                </Button>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
              <img 
                src="https://cdn.poehali.dev/projects/f30577af-cd37-41e4-9d3d-721bef925ef0/files/1a1a7791-36e6-466c-bd1a-afee28f95523.jpg"
                alt="Крафтовый сыр"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Наш ассортимент</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Все продукты изготовлены вручную из натуральных ингредиентов без консервантов и добавок
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary">{product.category}</Badge>
                    <span className="text-2xl">
                      {product.category === "Сыр" ? "🧀" : "🍬"}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    <Button size="sm" className="gap-2">
                      <Icon name="ShoppingCart" size={16} />
                      Заказать
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://cdn.poehali.dev/projects/f30577af-cd37-41e4-9d3d-721bef925ef0/files/46fa0bae-3787-483b-becf-7f6cac7b137d.jpg"
                alt="Домашние сладости"
                className="rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">О нашей сыроварне</h2>
              <p className="text-lg text-muted-foreground">
                Мы начали варить сыр дома из любви к натуральным продуктам и желания делиться 
                этой любовью с другими. Каждая головка сыра — это результат тщательного отбора 
                молока от местных фермеров и соблюдения традиционных технологий.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon name="Heart" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Сделано с любовью</h3>
                    <p className="text-muted-foreground">Каждый продукт создаётся вручную с особой заботой</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon name="Leaf" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">100% натурально</h3>
                    <p className="text-muted-foreground">Только качественные ингредиенты без химии</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon name="Star" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Проверенные рецепты</h3>
                    <p className="text-muted-foreground">Традиционные технологии и авторские разработки</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="zakupki" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">Совместные закупки</h2>
              <p className="text-lg text-muted-foreground">
                Присоединяйтесь к нашему сообществу! Мы регулярно организуем совместные закупки 
                фермерских продуктов — молоко, творог, сливки, мёд и многое другое напрямую 
                от проверенных производителей.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Icon name="Check" size={24} className="text-primary" />
                  <span className="text-lg">Цены ниже розничных на 20-30%</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Check" size={24} className="text-primary" />
                  <span className="text-lg">Гарантия свежести и качества</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Check" size={24} className="text-primary" />
                  <span className="text-lg">Удобная доставка или самовывоз</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Check" size={24} className="text-primary" />
                  <span className="text-lg">Новые закупки каждую неделю</span>
                </div>
              </div>
              <Button size="lg" className="gap-2">
                <Icon name="Users" size={20} />
                Вступить в закупку
              </Button>
            </div>
            <div>
              <img 
                src="https://cdn.poehali.dev/projects/f30577af-cd37-41e4-9d3d-721bef925ef0/files/151a083e-2af7-47da-bb88-92e9c88eccee.jpg"
                alt="Фермерские продукты"
                className="rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Отзывы наших клиентов</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Нам важно ваше мнение. Каждый отзыв помогает нам становиться лучше
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Icon key={i} name="Star" size={20} className="text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon name="User" size={20} className="text-primary" />
                    </div>
                    <span className="font-semibold">{review.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contacts" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Свяжитесь с нами</h2>
            <p className="text-lg text-muted-foreground">
              Готовы попробовать настоящий домашний сыр? Мы всегда рады новым клиентам!
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon name="Phone" size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Телефон</h3>
                  <a href="tel:+79991234567" className="text-lg text-primary hover:underline">
                    +7 (999) 123-45-67
                  </a>
                </CardContent>
              </Card>
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon name="Mail" size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Email</h3>
                  <a href="mailto:info@syrovarnya.ru" className="text-lg text-primary hover:underline">
                    info@syrovarnya.ru
                  </a>
                </CardContent>
              </Card>
            </div>
            <div className="flex justify-center gap-4 pt-6">
              <Button size="lg" variant="outline" className="gap-2">
                <Icon name="MessageCircle" size={20} />
                Telegram
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <span className="text-xl">📱</span>
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-foreground/5 py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🧀</span>
              <span className="font-bold text-lg">Домашняя Сыроварня</span>
            </div>
            <p className="text-muted-foreground text-center">
              © 2024 Все права защищены. Создано с любовью к натуральным продуктам
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
