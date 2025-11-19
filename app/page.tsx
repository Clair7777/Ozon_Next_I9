export default function Home() {
  return (
    <>
      <header>
        <nav>
          <div className="container">
            <div className="row">
              <div className="col">
                <div className="navbar-wrapper d-flex justify-content-between align-items-center">
                  <a className="logo" href="/"></a>
                  <div className="d-flex control-wrapper">
                    <div className="catalog-button">
                      <button>
                        <span className="catalog-button_burger"></span><span className="catalog-button_text">Каталог</span>
                      </button>
                      <div className="catalog">
                        <ul className="catalog-list">
                          <li>Игровая приставка</li>
                          <li>Периферия для ПК</li>
                          <li>Игры и софт</li>
                        </ul>
                      </div>
                    </div>
                    <div className="search">
                      <div className="search-wrapper">
                        <input className="search-wrapper_input" type="text" />
                      </div>
                      <div className="search-btn">
                        <button></button>
                      </div>
                    </div>
                  </div>
                  <a href="#" id="cart">
                    <span className="counter">0</span>
                    <span className="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path fill="currentColor" fillRule="nonzero"
                        d="M6 6a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2h5.133L21.82 18.496A4 4 0 0 1 17.85 22H6.149a4 4 0 0 1-3.969-3.504L.867 8H6V6zm6 2a1 1 0 0 1 0 2H3.133l1.03 8.248A2 2 0 0 0 6.149 20h11.704a2 2 0 0 0 1.984-1.752L20.867 10H16V6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2h4z">
                      </path>
                    </svg></span>
                    <span className="desc">Корзина</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <div className="container">
          <div className="row">
            <div className="col-3 col-xl-2 d-none d-lg-block">
              <div className="filter">
                <div className="filter-title">
                  <h5>Фильтр</h5>
                </div>
                <div className="filter-price">
                  <div className="filter-price_title">
                    Цена
                  </div>
                  <form>
                    <div className="filter-price_range">
                      <div className="filter-price_input-wrapper">
                        <label htmlFor="min" className="filter-price_label">от</label>
                        <input id="min" className="filter-price_input" />
                      </div>
                      <div className="filter-price_input-wrapper">
                        <label htmlFor="max" className="filter-price_label">до</label>
                        <input id="max" className="filter-price_input" />
                      </div>
                    </div>
                  </form>
                </div>
                <div className="filter-check">
                  <label className="filter-check_label">
                    <input type="checkbox" className="filter-check_checkbox" id="discount-checkbox" />
                    <span className="filter-check_checkmark"></span>
                    <span className="filter-check_label-text">Акция</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-9 col-xl-10">
              <div className="container">
                <div className="row no-gutters goods">

                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1033180284.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">33990 ₽</div>
                        <h5 className="card-title">Игровая приставка Sony PlayStation 4 Pro</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-sale">🔥Hot Sale🔥</div>
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1027495663.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">16499 ₽</div>
                        <h5 className="card-title">Игровая приставка Sony PlayStation 3 Super Slim</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1024358491.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">39990 ₽</div>
                        <h5 className="card-title">Игровая приставка Xbox One X</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-sale">🔥Hot Sale🔥</div>
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1024822131.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">23411 ₽</div>
                        <h5 className="card-title">Игровая приставка Xbox One S</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1021386685.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">24751 ₽</div>
                        <h5 className="card-title">Игровая приставка Nintendo Switch</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-sale">🔥Hot Sale🔥</div>
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1024928305.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">3624 ₽</div>
                        <h5 className="card-title">Игровая приставка Sega Retro Genesis HD</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-sale">🔥Hot Sale🔥</div>
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1021877092.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">1551 ₽</div>
                        <h5 className="card-title">Игровая приставка Dendy Junior</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <div className="card">
                      <div className="card-img-wrapper">
                        <span className="card-img-top"
                          style="background-image: url('https://cdn1.ozone.ru/multimedia/c400/1025222877.jpg')"></span>
                      </div>
                      <div className="card-body justify-content-between">
                        <div className="card-price">10445 ₽</div>
                        <h5 className="card-title">Игровая приставка Sony PlayStation classNameic</h5>
                        <button className="btn btn-primary">В корзину</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>


      </main>

      <div className="cart">
        <div className="cart-body">
          <div className="cart-title">Корзина</div>
          <div className="cart-total">Общая сумма: <span>0</span> руб</div>

          <div className="cart-wrapper">

          </div>
          <button className="btn btn-primary cart-confirm">Оформить заказ</button>
          <div className="cart-close">

          </div>
        </div>
      </div>
    </>
  );
}
