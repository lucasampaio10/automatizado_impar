const BasePage = require('../common/BasePage');

/**
 * HomePage - Page Object para tela inicial mobile
 */
class HomePage extends BasePage {
  // Seletores
  get selectors() {
    return {
      welcomeText: '~welcome-text',
      userAvatar: '~user-avatar',
      menuButton: '~menu-button',
      settingsButton: '~settings-button',
      logoutButton: '~logout-button',
      notificationBell: '~notification-bell',
      notificationBadge: '~notification-badge',
      searchInput: '~search-input',
      searchButton: '~search-button',
      refreshControl: '~refresh-control',
      bottomNavigation: '~bottom-navigation',
      homeTab: '~home-tab',
      profileTab: '~profile-tab',
      settingsTab: '~settings-tab',
    };
  }

  /**
   * Verifica se está na home
   */
  async verifyOnHomeScreen() {
    await this.waitForDisplayed(this.selectors.welcomeText);
  }

  /**
   * Obtém mensagem de boas-vindas
   */
  async getWelcomeMessage() {
    return await this.getText(this.selectors.welcomeText);
  }

  /**
   * Verifica mensagem de boas-vindas
   * @param {string} userName - Nome do usuário
   */
  async verifyWelcomeMessage(userName) {
    const message = await this.getWelcomeMessage();
    expect(message).toContain(userName);
  }

  /**
   * Abre menu lateral
   */
  async openMenu() {
    await this.click(this.selectors.menuButton);
  }

  /**
   * Abre configurações
   */
  async openSettings() {
    await this.click(this.selectors.settingsButton);
  }

  /**
   * Realiza logout
   */
  async logout() {
    await this.openMenu();
    await this.pause(500);
    await this.click(this.selectors.logoutButton);
  }

  /**
   * Abre notificações
   */
  async openNotifications() {
    await this.click(this.selectors.notificationBell);
  }

  /**
   * Verifica badge de notificações
   * @param {string} count - Contagem esperada
   */
  async verifyNotificationBadge(count) {
    await this.waitForDisplayed(this.selectors.notificationBadge);
    const badge = await this.getText(this.selectors.notificationBadge);
    expect(badge).toBe(count);
  }

  /**
   * Realiza busca
   * @param {string} term - Termo de busca
   */
  async search(term) {
    await this.clearAndType(this.selectors.searchInput, term);
    await this.hideKeyboard();
    await this.click(this.selectors.searchButton);
  }

  /**
   * Puxa para atualizar (pull to refresh)
   */
  async pullToRefresh() {
    const { height } = await browser.getWindowSize();
    await browser.touchAction([
      { action: 'press', x: 200, y: height * 0.2 },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: 200, y: height * 0.8 },
      { action: 'release' },
    ]);
  }

  /**
   * Navega para aba Home
   */
  async navigateToHome() {
    await this.click(this.selectors.homeTab);
  }

  /**
   * Navega para aba Perfil
   */
  async navigateToProfile() {
    await this.click(this.selectors.profileTab);
  }

  /**
   * Navega para aba Configurações
   */
  async navigateToSettings() {
    await this.click(this.selectors.settingsTab);
  }

  /**
   * Clica no avatar do usuário
   */
  async clickUserAvatar() {
    await this.click(this.selectors.userAvatar);
  }

  /**
   * Verifica se bottom navigation está visível
   */
  async verifyBottomNavigationVisible() {
    await this.waitForDisplayed(this.selectors.bottomNavigation);
  }
}

module.exports = new HomePage();
