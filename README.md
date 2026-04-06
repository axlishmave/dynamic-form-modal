# 📦 Dynamic Modal (Lightning Web Component)

A flexible and reusable modal component built on top of Salesforce **LightningModal**, designed to support **dynamic content**, **dynamic form fields**, and **parent‑controlled data flow**.  
This component is ideal for **LWR**, **Experience Cloud**, and **B2B Commerce Storefronts**.

---

## 🚀 Features

- Dynamic content injection from the parent component (via `<slot>`)
- Two‑way communication:
  - Parent → Modal (content, labels, callbacks)
  - Modal → Parent (form values, action result)
- Callback support to retrieve dynamic form data
- SLDS‑compliant layout, including two‑column grid support
- Full‑screen modal behavior in Experience Builder / LWR
- Customizable title and button labels
- Works with `LightningModal.open()`

---

## 📁 Component Structure

```
c/dynamicModal/
├── dynamicModal.js
├── dynamicModal.html
└── dynamicModal.js-meta.xml
```

---

# 📜 License
MIT License — free to use, modify, and adapt.
