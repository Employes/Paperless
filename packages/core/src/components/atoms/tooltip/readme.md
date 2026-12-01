# p-tooltip



<!-- Auto Generated Below -->


## Properties

| Property           | Attribute            | Description                                      | Type                                                                                                                                                                 | Default      |
| ------------------ | -------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `canManuallyClose` | `can-manually-close` | Wether to someone can manually close the popover | `boolean`                                                                                                                                                            | `true`       |
| `content`          | `content`            | The content of the popover                       | `string`                                                                                                                                                             | `undefined`  |
| `enableUserInput`  | `enable-user-input`  | Wether the tooltip can be shown by user input    | `boolean`                                                                                                                                                            | `true`       |
| `offset`           | `offset`             | The offset of the popover                        | `number`                                                                                                                                                             | `8`          |
| `placement`        | `placement`          | The placement of the popover                     | `"bottom" \| "bottom-end" \| "bottom-start" \| "left" \| "left-end" \| "left-start" \| "right" \| "right-end" \| "right-start" \| "top" \| "top-end" \| "top-start"` | `undefined`  |
| `show`             | `show`               | Wether to show the popover                       | `boolean`                                                                                                                                                            | `false`      |
| `strategy`         | `strategy`           | The strategy of the popover placement            | `"absolute" \| "fixed"`                                                                                                                                              | `'absolute'` |
| `triggerType`      | `trigger-type`       | The trigger type of the tooltip                  | `"click" \| "hover" \| "manual"`                                                                                                                                     | `'hover'`    |
| `variant`          | `variant`            | The variant of the popover                       | `"default" \| "error" \| "informative"`                                                                                                                              | `'default'`  |


## Events

| Event    | Description       | Type                   |
| -------- | ----------------- | ---------------------- |
| `isOpen` | Open change event | `CustomEvent<boolean>` |


## Dependencies

### Used by

 - [p-attachment](../../molecules/attachment)
 - [p-calendar](../../molecules/calendar)
 - [p-field-container](../../molecules/field/container)
 - [p-helper](../helper)
 - [p-table](../../organisms/table)

### Depends on

- [p-popover-container](../popover-container)

### Graph
```mermaid
graph TD;
  p-tooltip --> p-popover-container
  p-attachment --> p-tooltip
  p-calendar --> p-tooltip
  p-field-container --> p-tooltip
  p-helper --> p-tooltip
  p-table --> p-tooltip
  style p-tooltip fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
