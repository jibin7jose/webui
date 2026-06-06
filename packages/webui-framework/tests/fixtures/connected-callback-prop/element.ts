// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

import { WebUIElement, observable } from '../../../src/index.js';

export class MyChild extends WebUIElement {
  @observable value: string | undefined = undefined;

  connectedCallback(): void {
    super.connectedCallback();
    this.value = 'set-by-child';
  }
}

export class MyParent extends WebUIElement {
  @observable val: string | undefined = undefined;
}

MyChild.define('my-child');
MyParent.define('my-parent');
