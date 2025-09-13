# To learn more about how to use Nix to configure your environment
# see: https://developers.google.com/idx/guides/customize-idx-env
{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"
  # Use https://search.nixos.org/packages to find packages
  packages = [
    pkgs.nodejs_20
  ];
  # Sets environment variables in the workspace
  env = {
    VITE_FIREBASE_API_KEY = "AIzaSyDHU3MLkCO2yb1yCCIEM_9zQaqtKQ2bJG0";
    VITE_FIREBASE_AUTH_DOMAIN = "predesignsdesignerapp.firebaseapp.com";
    VITE_FIREBASE_PROJECT_ID = "predesignsdesignerapp";
    VITE_FIREBASE_STORAGE_BUCKET = "predesignsdesignerapp.firebasestorage.app";
    VITE_FIREBASE_MESSAGING_SENDER_ID = "913860834231";
    VITE_FIREBASE_APP_ID = "1:913860834231:web:bc07be235e61b64f19ae32";
    VITE_FIREBASE_MEASUREMENT_ID = "G-0Q93YQ76C4";
  };
  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      # "vscodevim.vim"
      "google.gemini-cli-vscode-ide-companion"
    ];
    workspace = {
      # Runs when a workspace is first created with this `dev.nix` file
      onCreate = {
        npm-install = "npm ci --no-audit --prefer-offline --no-progress --timing";
        # Open editors for the following files by default, if they exist:
        default.openFiles = [ "src/App.tsx" "src/App.ts" "src/App.jsx" "src/App.js" ];
      };
      # To run something each time the workspace is (re)started, use the `onStart` hook
    };
    # Enable previews and customize configuration
    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT" "--host" "0.0.0.0"];
          manager = "web";
        };
      };
    };
  };
}
