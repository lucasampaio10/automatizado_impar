const BasePage = require('../common/BasePage');

/**
 * HomePage - Page Object para a página inicial
 */
class HomePage extends BasePage {
  // Seletores da página
  selectors = {
    header: 'header',
    navbar: 'nav',
    logo: '[data-testid="logo"]',
    menuButton: '[data-testid="menu-button"]',
    userAvatar: '[data-testid="user-avatar"]',
    userDropdown: '[data-testid="user-dropdown"]',
    logoutButton: '[data-testid="logout-button"]',
    profileLink: '[data-testid="profile-link"]',
    settingsLink: '[data-testid="settings-link"]',
    searchInput: '[data-testid="search-input"]',
    searchButton: '[data-testid="search-button"]',
    notificationBell: '[data-testid="notification-bell"]',
    notificationBadge: '[data-testid="notification-badge"]',
    mainContent: 'main',
    footer: 'footer',
    welcomeMessage: '[data-testid="welcome-message"]',
  };

  /**
   * Navega para página inicial
   */
  visitHomePage() {
    this.visit('/');
    return this;
  }

  /**
   * Verifica se está na home
   */
  verifyOnHomePage() {
    this.verifyUrl('/');
    this.shouldBeVisible(this.selectors.header);
    return this;
  }

  /**
   * Clica no logo
   */
  clickLogo() {
    this.click(this.selectors.logo);
    return this;
  }

  /**
   * Abre menu do usuário
   */
  openUserMenu() {
    this.click(this.selectors.userAvatar);
    this.shouldBeVisible(this.selectors.userDropdown);
    return this;
  }

  /**
   * Realiza logout
   */
  logout() {
    this.openUserMenu();
    this.click(this.selectors.logoutButton);
    return this;
  }

  /**
   * Navega para perfil
   */
  goToProfile() {
    this.openUserMenu();
    this.click(this.selectors.profileLink);
    return this;
  }

  /**
   * Navega para configurações
   */
  goToSettings() {
    this.openUserMenu();
    this.click(this.selectors.settingsLink);
    return this;
  }

  /**
   * Realiza busca
   * @param {string} searchTerm - Termo de busca
   */
  search(searchTerm) {
    this.type(this.selectors.searchInput, searchTerm);
    this.click(this.selectors.searchButton);
    return this;
  }

  /**
   * Abre notificações
   */
  openNotifications() {
    this.click(this.selectors.notificationBell);
    return this;
  }

  /**
   * Verifica badge de notificações
   * @param {string} count - Contagem esperada
   */
  verifyNotificationCount(count) {
    this.shouldContainText(this.selectors.notificationBadge, count);
    return this;
  }

  /**
   * Verifica mensagem de boas-vindas
   * @param {string} userName - Nome do usuário
   */
  verifyWelcomeMessage(userName) {
    this.shouldBeVisible(this.selectors.welcomeMessage);
    this.shouldContainText(this.selectors.welcomeMessage, userName);
    return this;
  }

  /**
   * Verifica se header está visível
   */
  verifyHeaderVisible() {
    this.shouldBeVisible(this.selectors.header);
    this.shouldBeVisible(this.selectors.navbar);
    return this;
  }

  /**
   * Verifica se footer está visível
   */
  verifyFooterVisible() {
    this.scrollTo(this.selectors.footer);
    this.shouldBeVisible(this.selectors.footer);
    return this;
  }
}

module.exports = new HomePage();
