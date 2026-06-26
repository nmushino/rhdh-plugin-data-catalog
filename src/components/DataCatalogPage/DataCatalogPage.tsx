import React from 'react';
import { useEntity } from '@backstage/plugin-catalog-react';
import { useApi, configApiRef } from '@backstage/core-plugin-api';

const DB_EXPLORE_PATHS: Record<string, string> = {
  'a-cluster': '/explore?quickFilter=' + encodeURIComponent(JSON.stringify({
    query: { bool: { must: [
      { bool: { should: [{ term: { serviceType: 'postgres' } }] } },
      { bool: { should: [{ term: { 'service.displayName.keyword': 'external-shop-cluster-postgres-asite:5432' } }] } },
      { bool: { should: [{ term: { 'database.displayName': 'droneshopdb' } }] } },
      { bool: { should: [{ term: { 'databaseSchema.displayName': 'droneshop' } }] } },
      { bool: { should: [{ term: { 'entityType.keyword': 'table' } }] } },
    ] } },
  })) + '&page=1&size=15',
  'b-cluster': '/explore?quickFilter=' + encodeURIComponent(JSON.stringify({
    query: { bool: { must: [
      { bool: { should: [{ term: { serviceType: 'postgres' } }] } },
      { bool: { should: [{ term: { 'service.displayName.keyword': 'external-shop-cluster-postgres-bsite:5432' } }] } },
      { bool: { should: [{ term: { 'database.displayName': 'droneshopdb' } }] } },
      { bool: { should: [{ term: { 'databaseSchema.displayName': 'droneshop' } }] } },
      { bool: { should: [{ term: { 'entityType.keyword': 'table' } }] } },
    ] } },
  })) + '&page=1&size=15',
  'c-cluster': '/explore?quickFilter=' + encodeURIComponent(JSON.stringify({
    query: { bool: { must: [
      { bool: { should: [{ term: { serviceType: 'postgres' } }] } },
      { bool: { should: [{ term: { 'service.displayName.keyword': 'external-shop-cluster-postgres-csite:5432' } }] } },
      { bool: { should: [{ term: { 'database.displayName': 'droneshopdb' } }] } },
      { bool: { should: [{ term: { 'databaseSchema.displayName': 'droneshop' } }] } },
      { bool: { should: [{ term: { 'entityType.keyword': 'table' } }] } },
    ] } },
  })) + '&page=1&size=15',
};

function getOpenMetadataBaseUrl(appBaseUrl: string): string {
  // app.baseUrl = https://backstage-developer-hub-<ns>.<apps-domain>
  // → OpenMetadata = http://openmetadata-openmetadata.<apps-domain>
  const appsHost = appBaseUrl.replace(/^https?:\/\/[^.]+\./, '');
  return `http://openmetadata-openmetadata.${appsHost}`;
}

function getExploreUrl(entity: any, appBaseUrl: string): string {
  const annotation = entity.metadata.annotations?.['openmetadata/explore-url'];
  if (annotation) return annotation;
  const system: string = entity.spec?.system ?? 'a-cluster';
  const path = DB_EXPLORE_PATHS[system] ?? DB_EXPLORE_PATHS['a-cluster'];
  return `${getOpenMetadataBaseUrl(appBaseUrl)}${path}`;
}

export const DataCatalogContent = () => {
  const { entity } = useEntity();
  const config = useApi(configApiRef);
  const baseUrl = config.getString('app.baseUrl');
  const exploreUrl = getExploreUrl(entity, baseUrl);

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h2 style={{ marginBottom: '16px' }}>データカタログ</h2>

      <div style={{
        padding: '16px',
        background: '#f5f5f5',
        borderRadius: '8px',
        marginBottom: '24px',
        wordBreak: 'break-all',
      }}>
        <strong>OpenMetadata URL: </strong>
        <a href={exploreUrl} target="_blank" rel="noopener noreferrer">
          {exploreUrl}
        </a>
      </div>

      <a
        href={exploreUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          padding: '10px 24px',
          background: '#1976d2',
          color: '#fff',
          borderRadius: '4px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '14px',
        }}
      >
        データカタログを開く ↗
      </a>

      <div style={{ marginTop: '32px' }}>
        <p style={{ color: '#555', fontSize: '13px' }}>
          ※ セキュリティポリシー（Mixed Content）のため、HTTPS の RHDH ページ内に
          HTTP の OpenMetadata を直接埋め込むことができません。<br />
          上のボタンから新しいタブで開いてください。
        </p>
      </div>
    </div>
  );
};
