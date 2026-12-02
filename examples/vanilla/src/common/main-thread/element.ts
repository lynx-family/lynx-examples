import type {
  ElementRef,
  PageElementRef,
  RawTextElementRef,
  TextElementRef,
  ViewElementRef,
} from "@lynx-js/type-element-api";

type PageElement = {
  page: PageElementRef;
  pageId: number;
};

type TextWithRaw = {
  text: TextElementRef;
  raw: RawTextElementRef;
};

export function createPage(className: string): PageElement {
  const page = __CreatePage("0", 0);
  const pageId = __GetElementUniqueID(page);
  __SetClasses(page, className);
  return { page, pageId };
}

export function createText(
  pageId: number,
  className: string,
  value: string,
): TextWithRaw {
  const text = __CreateText(pageId);
  __SetClasses(text, className);
  const raw = __CreateRawText(value);
  __AppendElement(text, raw);
  return { text, raw };
}

export function createView(
  pageId: number,
  className: string,
): ViewElementRef {
  const view = __CreateView(pageId);
  __SetClasses(view, className);
  return view;
}

export function replaceChildren(
  parent: ElementRef,
  nextChildren: ElementRef[],
): void {
  const previousChildren = __GetChildren(parent);
  __ReplaceElements(parent, nextChildren, previousChildren);
}
