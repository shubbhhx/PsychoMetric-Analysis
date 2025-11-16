import React from 'react';
import {
  BarChart, Bar, LineChart, Line, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export function ConfidenceChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[1, 5]} />
        <Tooltip />
        <Bar dataKey="confidence" fill="#4F81BD" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function HappinessChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[1, 5]} />
        <Tooltip />
        <Bar dataKey="happiness" fill="#9BBB59" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StressChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[1, 5]} />
        <Tooltip />
        <Bar dataKey="mental_pressure" fill="#C0504D" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ClusterChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="pca1" label={{ value: 'PCA Component 1', position: 'insideBottomRight', offset: -5 }} />
        <YAxis dataKey="pca2" label={{ value: 'PCA Component 2', angle: -90, position: 'insideLeft' }} />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        {[0, 1, 2].map(cluster => (
          <Scatter
            key={cluster}
            name={`Cluster ${cluster}`}
            data={data.filter(d => d.cluster === cluster)}
            fill={['#4F81BD', '#9BBB59', '#C0504D'][cluster]}
          />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export function DistributionChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="metric" />
        <YAxis domain={[1, 5]} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="avg" stroke="#3498db" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
