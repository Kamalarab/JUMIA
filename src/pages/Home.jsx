import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Truck, ShieldCheck, RefreshCw, Headphones, ChevronLeft } from 'lucide-react'
import { formatPrice } from '../utils/format'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import ProductCard from '../components/product/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import { categories } from '../data/categories'
import { fetchFeaturedProducts, fetchBestSellers, fetchNewArrivals, fetchDeals } from '../services/api'
import './Home.css'

const brands = [
  'Apple', 'Samsung', 'Sony', 'LG', 'Dell', 'HP', 'ASUS', 'Lenovo',
  'Bose', 'Sennheiser', 'Canon', 'Nikon', 'DJI', 'Google', 'Microsoft', 'NVIDIA',
]

const heroSlides = [
  {
    tag: 'Summer Sale 2026',
    title: 'Up to 40% Off\nLatest Tech',
    desc: 'Shop the best deals on phones, laptops, gaming gear, and more.',
    btnText: 'Shop Now',
    btnLink: '/products',
    highlight: '40% Off',
    bg: 'linear-gradient(135deg, #1E293B 0%, #0f172a 100%)',
  },
  {
    tag: 'Gaming Week',
    title: 'Level Up Your\nSetup',
    desc: 'Save big on gaming laptops, consoles, RTX 5090, and accessories.',
    btnText: 'Shop Gaming',
    btnLink: '/products?category=gaming',
    highlight: 'Gaming',
    bg: 'linear-gradient(135deg, #1a0a2e 0%, #0f172a 50%, #1E293B 100%)',
  },
  {
    tag: 'New Arrivals',
    title: 'iPhone 16 Pro\nIs Here',
    desc: 'A18 Pro chip, 48MP camera, titanium design. Experience the future.',
    btnText: 'Shop Phones',
    btnLink: '/products?category=phones',
    highlight: 'iPhone 16 Pro',
    bg: 'linear-gradient(135deg, #0f172a 0%, #1E293B 50%, #2d1b69 100%)',
  },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [bestsellers, setBestsellers] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 })
  const sectionRefs = useRef([])

  const addToRefs = useCallback((el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el)
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const total = prev.hours * 3600 + prev.minutes * 60 + prev.seconds - 1
        if (total <= 0) return { hours: 0, minutes: 0, seconds: 0 }
        return {
          hours: Math.floor(total / 3600),
          minutes: Math.floor((total % 3600) / 60),
          seconds: total % 60,
        }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [f, b, n, d] = await Promise.all([
        fetchFeaturedProducts(),
        fetchBestSellers(),
        fetchNewArrivals(),
        fetchDeals(),
      ])
      setFeatured(f)
      setBestsellers(b)
      setNewArrivals(n)
      setDeals(d)
      setLoading(false)
    }
    load()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    sectionRefs.current.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [loading])

  return (
    <div className="home">
      <section className="hero">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{ prevEl: '.hero__nav--prev', nextEl: '.hero__nav--next' }}
          loop
          className="hero__swiper"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="hero__slide" style={{ background: slide.bg }}>
                <div className="container hero__slide-inner">
                  <div className="hero__content">
                    <span className="hero__tag">{slide.tag}</span>
                    <h1 className="hero__title">
                      {slide.title.split('\n').map((line, j) => (
                        <span key={j}>
                          {line.includes(slide.highlight) ? (
                            <>
                              {line.replace(slide.highlight, '')}
                              <span className="hero__highlight">{slide.highlight}</span>
                            </>
                          ) : line}
                          {j < slide.title.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </h1>
                    <p className="hero__desc">{slide.desc}</p>
                    <div className="hero__actions">
                      <Link to={slide.btnLink} className="hero__btn hero__btn--primary">
                        {slide.btnText} <ChevronRight size={18} />
                      </Link>
                    </div>
                  </div>
                  <div className="hero__stats">
                    <div className="hero__stat">
                      <span className="hero__stat-value">10K+</span>
                      <span className="hero__stat-label">Products</span>
                    </div>
                    <div className="hero__stat">
                      <span className="hero__stat-value">50K+</span>
                      <span className="hero__stat-label">Happy Customers</span>
                    </div>
                    <div className="hero__stat">
                      <span className="hero__stat-value">Free</span>
                      <span className="hero__stat-label">Shipping Over KSh 100</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <button className="hero__nav hero__nav--prev" aria-label="Previous slide">
            <ChevronLeft size={24} />
          </button>
          <button className="hero__nav hero__nav--next" aria-label="Next slide">
            <ChevronRight size={24} />
          </button>
        </Swiper>

        <div className="container hero__flash">
          <div className="hero__flash-card">
            <span className="hero__flash-tag">Flash Sale Ends In</span>
            <div className="hero__countdown">
              <div className="hero__countdown-item">
                <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                <label>Hours</label>
              </div>
              <span className="hero__countdown-sep">:</span>
              <div className="hero__countdown-item">
                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                <label>Mins</label>
              </div>
              <span className="hero__countdown-sep">:</span>
              <div className="hero__countdown-item">
                <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                <label>Secs</label>
              </div>
            </div>
            <div className="hero__flash-products">
              {deals.slice(0, 3).map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="hero__flash-product">
                  <img src={p.image} alt={p.name} />
                  <span className="hero__flash-product-name">{p.name.slice(0, 20)}...</span>
                  <span className="hero__flash-product-price">{formatPrice(p.price)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="features-bar">
        <div className="container features-bar__inner">
          <div className="features-bar__item">
            <Truck size={22} />
            <div>
              <strong>Free Shipping</strong>
              <span>On orders over KSh 100</span>
            </div>
          </div>
          <div className="features-bar__item">
            <ShieldCheck size={22} />
            <div>
              <strong>Secure Payment</strong>
              <span>100% protected</span>
            </div>
          </div>
          <div className="features-bar__item">
            <RefreshCw size={22} />
            <div>
              <strong>Free Returns</strong>
              <span>Within 30 days</span>
            </div>
          </div>
          <div className="features-bar__item">
            <Headphones size={22} />
            <div>
              <strong>24/7 Support</strong>
              <span>Dedicated assistance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/categories" className="section-link">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="categories-grid">
            {categories.slice(0, 8).map((cat, i) => (
              <Link key={cat.id} to={`/products?category=${cat.slug}`} className="category-card" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="category-card__image-wrap">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <span className="category-card__name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Flash Deals</h2>
            <Link to="/products?sort=price-asc" className="section-link">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <SwiperSlide key={i}><ProductCardSkeleton /></SwiperSlide>
                ))
              : deals.map(p => (
                  <SwiperSlide key={p.id}><ProductCard product={p} /></SwiperSlide>
                ))
            }
          </Swiper>
        </div>
      </section>

      <section className="section reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="section-link">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <SwiperSlide key={i}><ProductCardSkeleton /></SwiperSlide>
                ))
              : featured.map(p => (
                  <SwiperSlide key={p.id}><ProductCard product={p} /></SwiperSlide>
                ))
            }
          </Swiper>
        </div>
      </section>

      <section className="banner-section reveal" ref={addToRefs}>
        <div className="container">
          <div className="banner">
            <div className="banner__content">
              <span className="banner__tag">Gaming Week</span>
              <h2 className="banner__title">Level Up Your Setup</h2>
              <p className="banner__desc">Save big on gaming laptops, consoles, and accessories.</p>
              <Link to="/products?category=gaming" className="banner__btn">
                Shop Gaming <ChevronRight size={18} />
              </Link>
            </div>
            <div className="banner__visual">
              <div className="banner__icon">🎮</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Best Sellers</h2>
            <Link to="/products?sort=popular" className="section-link">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <SwiperSlide key={i}><ProductCardSkeleton /></SwiperSlide>
                ))
              : bestsellers.map(p => (
                  <SwiperSlide key={p.id}><ProductCard product={p} /></SwiperSlide>
                ))
            }
          </Swiper>
        </div>
      </section>

      <section className="section reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <Link to="/products?sort=newest" className="section-link">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <SwiperSlide key={i}><ProductCardSkeleton /></SwiperSlide>
                ))
              : newArrivals.map(p => (
                  <SwiperSlide key={p.id}><ProductCard product={p} /></SwiperSlide>
                ))
            }
          </Swiper>
        </div>
      </section>

      <section className="section brands-section reveal" ref={addToRefs}>
        <div className="container">
          <h2 className="section-title">Top Brands</h2>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 0, disableOnInteraction: false }}
            speed={5000}
            loop
            slidesPerView={4}
            breakpoints={{
              480: { slidesPerView: 5 },
              768: { slidesPerView: 6 },
              1024: { slidesPerView: 8 },
            }}
            className="brands-carousel"
          >
            {brands.map((brand, i) => (
              <SwiperSlide key={i}>
                <Link to={`/products?search=${brand}`} className="brand-card">
                  <div className="brand-card__logo">
                    {brand.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="brand-card__name">{brand}</span>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="newsletter">
        <div className="container newsletter__inner">
          <div className="newsletter__content">
            <h2 className="newsletter__title">Stay in the Loop</h2>
            <p className="newsletter__desc">
              Get exclusive deals, new arrivals, and tech news delivered to your inbox.
            </p>
          </div>
          <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter__input"
              aria-label="Email for newsletter"
            />
            <button type="submit" className="newsletter__btn">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  )
}
