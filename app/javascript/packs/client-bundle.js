import ReactOnRails from 'react-on-rails/client';

import HelloServer from '../src/HelloServer/ror_components/HelloServer';
import ProductCatalog from '../src/ProductCatalog/ror_components/ProductCatalog';

ReactOnRails.register({
  HelloServer,
  ProductCatalog,
});
