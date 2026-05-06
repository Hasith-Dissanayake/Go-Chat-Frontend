# GoChat Mobile App (Frontend)

The frontend of GoChat is a modern, responsive mobile application built using **React Native** and **Expo**. It provides a seamless user experience for real-time communication.

## 📱 Features

- **Intuitive Auth**: Beautifully designed Sign In and Sign Up screens.
- **Dynamic Home**: A centralized hub to view your chats and contacts.
- **Real-time Chat**: High-performance messaging interface using `FlashList`.
- **Profile Customization**: Manage your personal information and profile picture.
- **Cross-Platform**: Designed to run smoothly on both Android and iOS.

## 📸 Screenshots

| Sign In | Sign Up | Home | Chat |
| :---: | :---: | :---: | :---: |
| ![Sign In](./docs/screenshots/signin.png) | ![Sign Up](./docs/screenshots/signup.png) | ![Home](./docs/screenshots/home.png) | ![Chat](./docs/screenshots/chat.png) |

*Replace these placeholders with your actual screenshots in the `docs/screenshots/` directory.*

## 🛠️ Technology Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 52)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **UI Components**: React Native, Linear Gradient, Expo Image.
- **Data Persistence**: [Async Storage](https://react-native-async-storage.github.io/async-storage/) for local user session management.
- **Icons**: `@expo/vector-icons` (FontAwesome).

## 🚀 Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Expo Go](https://expo.dev/expo-go) app installed on your physical device or an emulator.

### Steps
1.  **Navigate to the directory**:
    ```bash
    cd expo/GoChat
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root of `expo/GoChat` (if not already present) and set your backend API URL:
    ```env
    EXPO_PUBLIC_URL=http://<your-ip-address>:8080
    ```

4.  **Start the development server**:
    ```bash
    npx expo start
    ```

5.  **Run the app**:
    - Scan the QR code with your phone (using Expo Go) to run on a physical device.
    - Press `a` for Android Emulator.
    - Press `i` for iOS Simulator.

## 📂 Folder Structure

- `app/`: Contains the main screens (routes) of the application.
- `components/`: Reusable UI components and configuration files.
- `assets/`: Images, fonts, and other static files.

---

[Back to Main Project](../../README.md)
