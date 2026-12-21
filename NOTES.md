# Notes: building the same screen on mobile

The web version is split into a typed `Parcel` model, a pure `filterParcels` function and small UI components. The model and the filtering logic do not depend on the UI, so they carry over to mobile almost unchanged.

## React Native

- **Components:** the same split: `SearchBar`, `StatusFilter`, `ParcelCard` and `EmptyState`. Use `View` and `Text` instead of `div` and `p`, `TextInput` for the search, and `Pressable` for the status chips and the reset button.
- **List rendering:** `FlatList` with `data={filteredParcels}`, `keyExtractor={(p) => p.trackingNumber}` and `ListEmptyComponent={<EmptyState />}`. `FlatList` only renders the rows on screen, which matters once the list gets long.
- **State:** `useState` for `searchText` and `status` in the parent screen, passed down as props, as on the web.
- **Search:** reuse `filterParcels` and `normalizeText` as they are (plain TypeScript). The filtered list is computed during render.
- **Accessibility:** `accessibilityLabel` on inputs, `accessibilityRole="button"` and `accessibilityState={{ selected }}` on the chips, and `AccessibilityInfo.announceForAccessibility` for the result count.

## Flutter

- **Components:** one widget per piece: `SearchBar`, `StatusFilter`, `ParcelCard` and `EmptyState`. Use `TextField` for the search, `ChoiceChip` or `DropdownButton` for the status, and `Card` + `ListTile` for each parcel.
- **List rendering:** `ListView.builder` over the filtered list. Show `EmptyState` instead when the list is empty.
- **State:** a `StatefulWidget` holding `searchText` and `status`, updated with `setState`. That is the Flutter equivalent of `useState`.
- **Search:** port `filterParcels` to a pure Dart function: `trim()`, `replaceAll(RegExp(r'\s+'), ' ')`, `toLowerCase()`, then `where(...)`. `Parcel` becomes a Dart class and the status becomes an `enum`.
- **Accessibility:** `InputDecoration(labelText: ...)` for labels, `Semantics` widgets for icons, and `SemanticsService.announce` for the result count.

## What I would test

- **Unit:** the filter function. That covers empty search, each field, case and extra spaces, status alone, status + search combined, no match, and no change to the input list. On Flutter, the same cases with `package:test`.
- **Component:** typing updates the list, changing the status updates the list, the empty state appears and "Reset filters" restores all parcels. Tools: React Native Testing Library, or Flutter `testWidgets`.
- **Accessibility:** use the screen reader (VoiceOver / TalkBack) to check labels, the status icons and the result count announcement. Check large font sizes as well.
- **Layout:** check a small phone (320pt wide) and a tablet, in portrait and landscape.
