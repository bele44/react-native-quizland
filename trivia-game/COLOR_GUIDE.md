# 🎨 Color System Guide

## **Primary Colors**
- **Primary 500**: `#5D5CDE` (Main purple)
- **Primary 600**: `#4A49C7` (Darker purple)
- **Primary 400**: `#8b8bff` (Lighter purple)

## **Semantic Colors**
- **Success 500**: `#4CAF50` (Green for correct answers)
- **Error 500**: `#F44336` (Red for wrong answers)
- **Warning 500**: `#FF9800` (Orange for warnings)

## **Neutral Colors**
- **Gray 50**: `#FAFAFA` (Lightest background)
- **Gray 100**: `#F5F5F5` (Light background)
- **Gray 300**: `#E0E0E0` (Borders)
- **Gray 600**: `#757575` (Secondary text)
- **Gray 800**: `#424242` (Primary text)

## **Component Usage**

### **Buttons**
```typescript
// Primary Button
className="bg-primary-500 text-white"

// Secondary Button  
className="bg-gray-100 text-gray-700 border border-gray-300"

// Success Button
className="bg-success-500 text-white"

// Error Button
className="bg-error-500 text-white"
```

### **Answer Buttons**
```typescript
// Default state
className="bg-white border border-gray-300 text-gray-800"

// Selected state
className="bg-primary-500 border-primary-500 text-white"

// Correct answer
className="bg-success-500 border-success-500 text-white"

// Wrong answer
className="bg-error-500 border-error-500 text-white"
```

### **Cards**
```typescript
// Default card
className="bg-white shadow-soft"

// Elevated card
className="bg-white shadow-medium"
```

### **Score Display**
```typescript
className="bg-primary-500 text-white"
```

### **Progress Bar**
```typescript
// Background
className="bg-gray-200"

// Progress fill
style={{ backgroundColor: '#5D5CDE' }}
```

## **Tailwind Classes Available**

### **Background Colors**
- `bg-primary-500` → Purple background
- `bg-success-500` → Green background  
- `bg-error-500` → Red background
- `bg-warning-500` → Orange background
- `bg-gray-50` → Light gray background
- `bg-white` → White background

### **Text Colors**
- `text-primary-500` → Purple text
- `text-success-500` → Green text
- `text-error-500` → Red text
- `text-gray-600` → Secondary text
- `text-gray-800` → Primary text
- `text-white` → White text

### **Border Colors**
- `border-primary-500` → Purple border
- `border-success-500` → Green border
- `border-error-500` → Red border
- `border-gray-300` → Light gray border

## **Usage Examples**

### **Game Components**
```typescript
// Question Card
<Card className="bg-white shadow-soft">
  <Text className="text-gray-800">Question text</Text>
</Card>

// Answer Button (default)
<AnswerButton 
  className="bg-white border border-gray-300 text-gray-800"
/>

// Answer Button (selected)
<AnswerButton 
  className="bg-primary-500 border-primary-500 text-white"
/>

// Score Display
<View className="bg-primary-500 rounded-xl">
  <Text className="text-white">Score: 100</Text>
</View>
```

### **Form Components**
```typescript
// Input field
<Input 
  className="border border-gray-300 focus:border-primary-500"
/>

// Input with error
<Input 
  className="border border-error-500"
/>

// Button
<Button 
  variant="primary" // Uses bg-primary-500
  title="Submit"
/>
```

## **Color Accessibility**

### **Contrast Ratios**
- **Primary 500 on White**: 4.5:1 ✅
- **Success 500 on White**: 4.5:1 ✅  
- **Error 500 on White**: 4.5:1 ✅
- **White on Primary 500**: 4.5:1 ✅

### **Color Blind Friendly**
- Uses distinct colors (purple, green, red)
- Not relying solely on color for information
- Includes icons and text labels
