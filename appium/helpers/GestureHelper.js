/**
 * GestureHelper - Helpers para gestos mobile
 */
class GestureHelper {
  /**
   * Swipe da esquerda para direita
   */
  async swipeRight() {
    const { width, height } = await browser.getWindowSize();
    await browser.touchAction([
      { action: 'press', x: width * 0.2, y: height * 0.5 },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: width * 0.8, y: height * 0.5 },
      { action: 'release' },
    ]);
  }

  /**
   * Swipe da direita para esquerda
   */
  async swipeLeft() {
    const { width, height } = await browser.getWindowSize();
    await browser.touchAction([
      { action: 'press', x: width * 0.8, y: height * 0.5 },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: width * 0.2, y: height * 0.5 },
      { action: 'release' },
    ]);
  }

  /**
   * Swipe de cima para baixo
   */
  async swipeDown() {
    const { width, height } = await browser.getWindowSize();
    await browser.touchAction([
      { action: 'press', x: width * 0.5, y: height * 0.2 },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: width * 0.5, y: height * 0.8 },
      { action: 'release' },
    ]);
  }

  /**
   * Swipe de baixo para cima
   */
  async swipeUp() {
    const { width, height } = await browser.getWindowSize();
    await browser.touchAction([
      { action: 'press', x: width * 0.5, y: height * 0.8 },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: width * 0.5, y: height * 0.2 },
      { action: 'release' },
    ]);
  }

  /**
   * Swipe em um elemento específico
   * @param {string} selector - Seletor do elemento
   * @param {string} direction - Direção (left, right, up, down)
   */
  async swipeElement(selector, direction) {
    const element = await $(selector);
    const location = await element.getLocation();
    const size = await element.getSize();

    const centerX = location.x + size.width / 2;
    const centerY = location.y + size.height / 2;

    let startX, startY, endX, endY;

    switch (direction) {
      case 'left':
        startX = centerX + size.width * 0.3;
        endX = centerX - size.width * 0.3;
        startY = endY = centerY;
        break;
      case 'right':
        startX = centerX - size.width * 0.3;
        endX = centerX + size.width * 0.3;
        startY = endY = centerY;
        break;
      case 'up':
        startY = centerY + size.height * 0.3;
        endY = centerY - size.height * 0.3;
        startX = endX = centerX;
        break;
      case 'down':
        startY = centerY - size.height * 0.3;
        endY = centerY + size.height * 0.3;
        startX = endX = centerX;
        break;
    }

    await browser.touchAction([
      { action: 'press', x: startX, y: startY },
      { action: 'wait', ms: 300 },
      { action: 'moveTo', x: endX, y: endY },
      { action: 'release' },
    ]);
  }

  /**
   * Toque longo em elemento
   * @param {string} selector - Seletor do elemento
   * @param {number} duration - Duração em ms
   */
  async longPress(selector, duration = 2000) {
    const element = await $(selector);
    const location = await element.getLocation();
    const size = await element.getSize();

    const x = location.x + size.width / 2;
    const y = location.y + size.height / 2;

    await browser.touchAction([
      { action: 'press', x, y },
      { action: 'wait', ms: duration },
      { action: 'release' },
    ]);
  }

  /**
   * Duplo toque em elemento
   * @param {string} selector - Seletor do elemento
   */
  async doubleTap(selector) {
    const element = await $(selector);
    await element.doubleClick();
  }

  /**
   * Pinch zoom in
   */
  async pinchZoomIn() {
    const { width, height } = await browser.getWindowSize();
    const centerX = width / 2;
    const centerY = height / 2;

    await browser.touchAction([
      [
        { action: 'press', x: centerX - 50, y: centerY },
        { action: 'moveTo', x: centerX - 100, y: centerY },
        { action: 'release' },
      ],
      [
        { action: 'press', x: centerX + 50, y: centerY },
        { action: 'moveTo', x: centerX + 100, y: centerY },
        { action: 'release' },
      ],
    ]);
  }

  /**
   * Pinch zoom out
   */
  async pinchZoomOut() {
    const { width, height } = await browser.getWindowSize();
    const centerX = width / 2;
    const centerY = height / 2;

    await browser.touchAction([
      [
        { action: 'press', x: centerX - 100, y: centerY },
        { action: 'moveTo', x: centerX - 50, y: centerY },
        { action: 'release' },
      ],
      [
        { action: 'press', x: centerX + 100, y: centerY },
        { action: 'moveTo', x: centerX + 50, y: centerY },
        { action: 'release' },
      ],
    ]);
  }

  /**
   * Scroll até elemento visível
   * @param {string} selector - Seletor do elemento
   * @param {number} maxScrolls - Máximo de scrolls
   */
  async scrollUntilVisible(selector, maxScrolls = 5) {
    let scrollCount = 0;
    const element = await $(selector);

    while (scrollCount < maxScrolls) {
      const isDisplayed = await element.isDisplayed();
      if (isDisplayed) {
        return true;
      }

      await this.swipeUp();
      scrollCount++;
    }

    return false;
  }

  /**
   * Drag and drop
   * @param {string} sourceSelector - Seletor do elemento origem
   * @param {string} targetSelector - Seletor do elemento destino
   */
  async dragAndDrop(sourceSelector, targetSelector) {
    const source = await $(sourceSelector);
    const target = await $(targetSelector);

    const sourceLocation = await source.getLocation();
    const sourceSize = await source.getSize();
    const targetLocation = await target.getLocation();
    const targetSize = await target.getSize();

    const startX = sourceLocation.x + sourceSize.width / 2;
    const startY = sourceLocation.y + sourceSize.height / 2;
    const endX = targetLocation.x + targetSize.width / 2;
    const endY = targetLocation.y + targetSize.height / 2;

    await browser.touchAction([
      { action: 'press', x: startX, y: startY },
      { action: 'wait', ms: 1000 },
      { action: 'moveTo', x: endX, y: endY },
      { action: 'release' },
    ]);
  }

  /**
   * Toque em coordenadas específicas
   * @param {number} x - Coordenada X
   * @param {number} y - Coordenada Y
   */
  async tapCoordinates(x, y) {
    await browser.touchAction([
      { action: 'tap', x, y },
    ]);
  }
}

module.exports = new GestureHelper();
