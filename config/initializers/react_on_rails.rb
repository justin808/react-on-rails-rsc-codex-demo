# frozen_string_literal: true

ReactOnRails.configure do |config|
  config.server_bundle_js_file = "server-bundle.js"
  config.build_test_command = "RAILS_ENV=test bin/shakapacker"

  # Auto-register components found under app/javascript/src/**/ror_components
  config.auto_load_bundle = true
  config.components_subdirectory = "ror_components"

  # Keep SSR bundles private (outside public/)
  config.enforce_private_server_bundles = true
end
