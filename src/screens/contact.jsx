function Contact() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg  bgg">
                <div className="container-fluid f1">
                    <a className="navbar-brand text-white" href="/">Home</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <a className="nav-link active text-white" text-white href="/blog">Blog</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="/contact">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <div className="bg-light min-vh-100">
                <nav className="navbar navbar-dark bg-primary shadow">
                    <div className="container">
                        <span className="navbar-brand mb-0 h1">Контакты</span>
                    </div>
                </nav>

                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="card shadow border-0">
                                <div className="card-body p-5">
                                    <h2 className="mb-4 text-center">Свяжитесь с нами</h2>

                                    <div className="row mb-4">
                                        <div className="col-md-6">
                                            <h5>📍 Адрес</h5>
                                            <p>г. Ош, ул. Ош 123</p>
                                        </div>

                                        <div className="col-md-6">
                                            <h5>📞 Телефон</h5>
                                            <p>+996 700 123 456</p>
                                        </div>
                                    </div>

                                    <div className="row mb-4">
                                        <div className="col-md-6">
                                            <h5>✉️ Email</h5>
                                            <p>email</p>
                                        </div>

                                        <div className="col-md-6">
                                            <h5>⏰ Время работы</h5>
                                            <p>Пн - Пт: 09:00 - 18:00</p>
                                        </div>
                                    </div>

                                    <form>
                                        <div className="mb-3">
                                            <label className="form-label">Ваше имя</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Введите имя"
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Введите email"
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Сообщение</label>
                                            <textarea
                                                className="form-control"
                                                rows="5"
                                                placeholder="Введите сообщение"
                                            ></textarea>
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100">
                                            Отправить
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="bg-dark text-light text-center py-3">
                    <p className="mb-0"> 2026 Все права защищены</p>
                </footer>
            </div>
        </div>

    )
}
export default Contact