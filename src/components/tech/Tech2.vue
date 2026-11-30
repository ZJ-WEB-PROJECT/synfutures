<template>
  <section class="token">
    <div class="column">
      <div class="stage">
        <video ref="heroVideo" :src="heroVideoSrc" :poster="heroPoster" loop muted playsinline autoplay preload="auto"
          style="cursor: auto; width: 100%; height: 100%; border-radius: 0px; display: block; object-fit: cover; background-color: rgba(0, 0, 0, 0); object-position: 50% 50%;"></video>
        <h2>HYPE is the native token of the Hyperliquid blockchain.</h2>
      </div>
      <ul class="grid">
        <li v-for="item in items" :key="item.label" :class="{ empty: item.empty }">
          <template v-if="!item.empty">
            <img data-framer-name="Icon" alt="" class="framer-aFMEI framer-dcdzo3"
              :src="item.icon">
            <p class="label">{{ item.label }}</p>
            <p class="body">{{ item.body }}</p>
          </template>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const images = import.meta.glob('../../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

function iconSrc(value) {
  if (!value.startsWith('data:image/svg+xml,')) return value
  const svg = value
    .slice('data:image/svg+xml,'.length)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

import heroVideoSrc from '@/assets/media/HL-3Dblobliquid-web-2-mid.mp4'

const items = [
  {
    icon: iconSrc('data:image/svg+xml,&lt;svg display=&quot;block&quot; role=&quot;presentation&quot; viewBox=&quot;0 0 56 56&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;&gt;&lt;g d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z M 32.794 4.11 C 25.052 4.11 18.373 8.744 15.378 15.381 C 8.742 18.375 4.112 25.054 4.112 32.796 C 4.112 43.321 12.676 51.889 23.205 51.889 C 30.943 51.889 37.622 47.256 40.617 40.619 C 47.253 37.629 51.887 30.945 51.887 23.203 C 51.887 12.678 43.323 4.11 32.794 4.11 Z M 35.886 43.418 C 32.845 47.044 28.283 49.352 23.197 49.348 C 14.142 49.348 6.658 41.86 6.654 32.809 C 6.654 27.718 8.958 23.157 12.579 20.116 C 13.121 19.658 13.938 20.124 13.85 20.831 C 13.752 21.611 13.701 22.403 13.701 23.203 C 13.701 33.732 22.265 42.296 32.794 42.296 C 33.599 42.296 34.395 42.245 35.174 42.148 C 35.878 42.059 36.348 42.872 35.89 43.418 Z M 41.807 37.082 C 40.828 37.718 39.778 38.256 38.673 38.675 C 36.614 39.463 34.357 39.848 31.998 39.738 C 23.544 39.34 16.666 32.466 16.264 24.012 C 16.149 21.649 16.535 19.387 17.322 17.325 C 17.742 16.219 18.28 15.169 18.915 14.19 C 21.871 9.659 26.987 6.652 32.794 6.652 C 41.921 6.652 49.346 14.08 49.346 23.203 C 49.346 29.01 46.343 34.126 41.807 37.082 Z M 34.066 20.261 L 34.066 12.908 L 31.525 12.908 L 31.525 20.261 C 31.525 20.943 30.975 21.493 30.293 21.493 L 22.94 21.493 L 22.94 24.035 L 30.293 24.035 C 30.975 24.035 31.525 24.585 31.525 25.267 L 31.525 32.62 L 34.066 32.62 L 34.066 25.267 C 34.066 24.585 34.617 24.035 35.299 24.035 L 42.652 24.035 L 42.652 21.493 L 35.299 21.493 C 34.617 21.493 34.066 20.943 34.066 20.261 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;pW6NcIf8W&quot; width=&quot;56px&quot;&gt;&lt;path d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;KWklu5ztX&quot; width=&quot;56px&quot;/&gt;&lt;path d=&quot;M 28.682 0 C 20.939 0 14.26 4.633 11.266 11.27 C 4.629 14.265 0 20.944 0 28.686 C 0 39.211 8.564 47.779 19.093 47.779 C 26.831 47.779 33.51 43.145 36.504 36.508 C 43.141 33.518 47.774 26.835 47.774 19.093 C 47.774 8.568 39.21 0 28.682 0 Z M 31.773 39.308 C 28.732 42.933 24.171 45.242 19.084 45.237 C 10.029 45.237 2.545 37.749 2.541 28.698 C 2.541 23.608 4.845 19.046 8.466 16.005 C 9.009 15.548 9.826 16.014 9.737 16.721 C 9.64 17.5 9.589 18.292 9.589 19.093 C 9.589 29.622 18.153 38.186 28.682 38.186 C 29.486 38.186 30.282 38.135 31.062 38.038 C 31.765 37.948 32.235 38.762 31.778 39.308 Z M 37.694 32.972 C 36.716 33.607 35.666 34.145 34.56 34.564 C 32.502 35.352 30.244 35.738 27.885 35.628 C 19.432 35.229 12.553 28.355 12.151 19.902 C 12.037 17.538 12.422 15.277 13.21 13.214 C 13.629 12.109 14.167 11.058 14.802 10.08 C 17.759 5.548 22.875 2.541 28.682 2.541 C 37.809 2.541 45.233 9.97 45.233 19.093 C 45.233 24.899 42.23 30.016 37.694 32.972 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;47.77872400000001px&quot; id=&quot;bhjxsUUhH&quot; transform=&quot;translate(4.113 4.11)&quot; width=&quot;47.77430000000001px&quot;/&gt;&lt;path d=&quot;M 11.126 7.353 L 11.126 0 L 8.585 0 L 8.585 7.353 C 8.585 8.034 8.034 8.585 7.353 8.585 L 0 8.585 L 0 11.126 L 7.353 11.126 C 8.034 11.126 8.585 11.677 8.585 12.359 L 8.585 19.711 L 11.126 19.711 L 11.126 12.359 C 11.126 11.677 11.677 11.126 12.359 11.126 L 19.711 11.126 L 19.711 8.585 L 12.359 8.585 C 11.677 8.585 11.126 8.034 11.126 7.353 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;19.711272px&quot; id=&quot;oJ0yTB6dr&quot; transform=&quot;translate(22.94 12.908)&quot; width=&quot;19.711243999999994px&quot;/&gt;&lt;/g&gt;&lt;/svg&gt;'),
    label: 'Staking',
    body: 'Users delegate HYPE to validators, who secure the network',
  },
  {
    icon: iconSrc('data:image/svg+xml,&lt;svg display=&quot;block&quot; role=&quot;presentation&quot; viewBox=&quot;0 0 56 56&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;&gt;&lt;g d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z M 38.066 25.054 C 36.127 24.994 34.284 25.367 32.62 26.087 C 32.243 26.248 31.921 25.778 32.209 25.486 L 49.9 7.795 L 48.104 5.999 L 30.841 23.262 C 30.557 23.546 30.087 23.241 30.231 22.868 C 30.972 21.009 31.29 18.934 31.061 16.765 C 30.418 10.713 25.462 5.889 19.393 5.398 C 11.511 4.762 4.95 11.323 5.586 19.205 C 6.073 25.274 10.897 30.229 16.953 30.873 C 19.122 31.102 21.197 30.788 23.056 30.043 C 23.429 29.895 23.734 30.369 23.45 30.653 L 5.95 48.153 L 7.746 49.949 L 25.301 32.393 C 25.589 32.106 26.063 32.427 25.903 32.804 C 25.183 34.469 24.81 36.315 24.869 38.255 C 25.085 45.163 30.9 50.724 37.812 50.644 C 44.75 50.563 50.374 44.934 50.455 37.997 C 50.535 31.085 44.97 25.274 38.066 25.058 Z M 8.123 18.985 C 7.623 12.674 12.87 7.426 19.177 7.93 C 24.145 8.324 28.164 12.348 28.562 17.312 C 29.066 23.622 23.815 28.874 17.504 28.37 C 12.54 27.972 8.517 23.948 8.123 18.985 Z M 38.498 48.064 C 32.188 48.568 26.94 43.317 27.44 37.01 C 27.834 32.042 31.858 28.018 36.825 27.625 C 43.136 27.121 48.388 32.372 47.884 38.683 C 47.49 43.651 43.466 47.67 38.498 48.068 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;F8w7sXI_v&quot; width=&quot;56px&quot;&gt;&lt;path d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;bejOJiXgv&quot; width=&quot;56px&quot;/&gt;&lt;path d=&quot;M 32.523 19.699 C 30.584 19.639 28.741 20.012 27.077 20.732 C 26.7 20.893 26.378 20.423 26.666 20.131 L 44.357 2.44 L 42.561 0.644 L 25.298 17.907 C 25.014 18.191 24.544 17.886 24.688 17.513 C 25.429 15.654 25.747 13.579 25.518 11.41 C 24.874 5.358 19.919 0.534 13.85 0.043 C 5.968 -0.593 -0.593 5.968 0.043 13.85 C 0.53 19.919 5.354 24.874 11.41 25.518 C 13.579 25.747 15.654 25.433 17.513 24.688 C 17.886 24.54 18.191 25.014 17.907 25.298 L 0.407 42.798 L 2.203 44.594 L 19.758 27.038 C 20.046 26.751 20.52 27.072 20.359 27.449 C 19.639 29.114 19.267 30.96 19.326 32.9 C 19.542 39.808 25.357 45.369 32.269 45.289 C 39.206 45.208 44.831 39.579 44.911 32.642 C 44.992 25.73 39.427 19.919 32.523 19.703 Z M 2.58 13.63 C 2.08 7.319 7.327 2.071 13.634 2.575 C 18.602 2.969 22.621 6.993 23.019 11.957 C 23.523 18.267 18.271 23.519 11.961 23.015 C 6.997 22.617 2.973 18.593 2.58 13.63 Z M 32.955 42.709 C 26.645 43.213 21.397 37.962 21.897 31.655 C 22.291 26.687 26.314 22.663 31.282 22.27 C 37.593 21.766 42.845 27.017 42.341 33.328 C 41.947 38.296 37.923 42.315 32.955 42.713 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;45.28945735535145px&quot; id=&quot;IV_TsxqPh&quot; transform=&quot;translate(5.543 5.355)&quot; width=&quot;44.912334085096035px&quot;/&gt;&lt;/g&gt;&lt;/svg&gt;'),
    label: 'Trading discounts',
    body: 'Users earn fee discounts on HyperCore by staking HYPE',
  },
  {
    icon: iconSrc('data:image/svg+xml,<svg display=&quot;block&quot; role=&quot;presentation&quot; viewBox=&quot;0 0 56 56&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;><g d=&quot;M 0 0 L 56 0 L 56 56 L 0 56 Z M 43.093 15.084 L 41.257 16.92 L 32.176 7.843 C 31.116 6.783 29.303 7.536 29.302 9.033 L 29.302 17.896 C 29.302 19.071 30.215 20.031 31.37 20.251 C 39.656 21.828 45.92 29.11 45.92 37.855 C 45.92 47.752 37.897 55.775 28 55.775 C 18.103 55.775 10.08 47.752 10.08 37.855 C 10.08 29.107 16.348 21.824 24.637 20.25 C 25.792 20.031 26.705 19.07 26.705 17.895 L 26.705 9.033 C 26.705 7.536 24.892 6.782 23.831 7.843 L 23.827 7.843 L 14.75 16.92 L 12.915 15.084 L 28.004 0 Z M 26.705 25.022 C 26.705 23.712 25.576 22.667 24.304 22.982 C 17.628 24.636 12.678 30.667 12.678 37.855 C 12.678 46.316 19.538 53.176 28 53.176 C 36.462 53.176 43.322 46.316 43.322 37.855 C 43.322 30.67 38.377 24.641 31.705 22.984 C 30.432 22.668 29.302 23.713 29.302 25.024 L 29.302 37.898 L 26.705 37.898 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;Iruow4m6V&quot; width=&quot;56px&quot;><path d=&quot;M 0 0 L 56 0 L 56 56 L 0 56 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;em56XY2cy&quot; width=&quot;56px&quot;/><path d=&quot;M 33.013 15.084 L 31.177 16.92 L 22.096 7.843 C 21.036 6.783 19.223 7.536 19.222 9.033 L 19.222 17.896 C 19.222 19.071 20.135 20.031 21.29 20.251 C 29.576 21.828 35.84 29.11 35.84 37.855 C 35.84 47.752 27.817 55.775 17.92 55.775 C 8.023 55.775 0 47.752 0 37.855 C 0 29.107 6.268 21.824 14.557 20.25 C 15.712 20.031 16.625 19.07 16.625 17.895 L 16.625 9.033 C 16.625 7.536 14.812 6.782 13.751 7.843 L 13.747 7.843 L 4.67 16.92 L 2.835 15.084 L 17.924 0 Z M 16.625 25.022 C 16.625 23.712 15.496 22.667 14.224 22.982 C 7.548 24.636 2.598 30.667 2.598 37.855 C 2.598 46.316 9.458 53.176 17.92 53.176 C 26.382 53.176 33.242 46.316 33.242 37.855 C 33.242 30.67 28.297 24.641 21.625 22.984 C 20.352 22.668 19.222 23.713 19.222 25.024 L 19.222 37.898 L 16.625 37.898 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;55.7746px&quot; id=&quot;YeAJfxcBd&quot; transform=&quot;translate(10.08 0)&quot; width=&quot;35.84000007629393px&quot;/></g></svg>'),
    label: 'Asset Deployment',
    body: 'Quote asset issuers and HIP-3 deployers stake HYPE to deploy markets on HyperCore',
  },
  {
    icon: iconSrc('data:image/svg+xml,<svg display=&quot;block&quot; role=&quot;presentation&quot; viewBox=&quot;0 0 56 56&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;><g d=&quot;M 0 0 L 56 0 L 56 56 L 0 56 Z M 2.75 2.75 L 53.252 2.75 L 53.252 53.252 L 2.75 53.252 Z M 28.001 2.752 C 14.078 2.752 2.75 14.08 2.75 28.003 C 2.75 41.926 14.078 53.254 28.001 53.254 C 41.924 53.254 53.252 41.926 53.252 28.003 C 53.252 14.08 41.924 2.752 28.001 2.752 Z M 28.001 50.735 C 15.468 50.735 5.269 40.536 5.269 28.003 C 5.269 15.47 15.468 5.271 28.001 5.271 C 40.534 5.271 50.733 15.47 50.733 28.003 C 50.733 40.536 40.534 50.735 28.001 50.735 Z M 39.509 15.464 C 37.384 14.456 35.087 14.624 33.508 15.913 C 32.022 17.139 31.153 18.886 30.313 20.569 C 28.957 23.286 28.008 24.961 25.712 25.121 C 23.73 25.251 22.781 24.205 21.403 22.497 C 20.199 20.998 18.834 19.297 16.315 19.297 C 12.817 19.297 10.642 22.639 10.642 28.018 C 10.642 33.023 12.267 38.376 16.827 38.376 C 19.036 38.376 20.299 36.571 21.416 34.975 C 22.898 32.863 23.948 31.595 26.073 31.864 C 28.147 32.124 29.226 33.93 30.477 36.021 C 31.287 37.373 32.123 38.771 33.307 39.812 C 34.34 40.728 35.595 41.194 36.91 41.194 C 37.724 41.194 38.56 41.013 39.378 40.648 C 43.115 38.968 45.345 34.186 45.345 27.858 C 45.345 21.531 43.161 17.206 39.504 15.472 Z M 38.35 38.343 C 37.132 38.893 35.906 38.737 34.982 37.919 C 34.088 37.133 33.391 35.962 32.648 34.723 C 31.262 32.406 29.688 29.777 26.396 29.362 C 26.109 29.325 25.82 29.307 25.531 29.307 C 22.315 29.307 20.623 31.725 19.359 33.527 C 18.347 34.975 17.671 35.853 16.835 35.853 C 16.378 35.853 14.979 35.853 14.001 33.275 C 13.25 31.293 13.17 28.937 13.17 28.014 C 13.17 26.977 13.321 21.812 16.323 21.812 C 17.57 21.812 18.288 22.627 19.447 24.071 C 20.799 25.755 22.483 27.842 25.884 27.632 C 29.742 27.367 31.245 24.352 32.572 21.69 C 33.328 20.171 34.046 18.735 35.113 17.857 C 35.923 17.193 37.195 17.151 38.434 17.735 C 41.192 19.045 42.838 22.824 42.838 27.846 C 42.838 34.094 40.525 37.364 38.354 38.338 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;fRh5LBsa5&quot; width=&quot;56px&quot;><path d=&quot;M 0 0 L 56 0 L 56 56 L 0 56 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;sZ_sGZRTx&quot; width=&quot;56px&quot;/><g d=&quot;M 0 0 L 50.502 0 L 50.502 50.502 L 0 50.502 Z M 25.251 0.002 C 11.328 0.002 0 11.33 0 25.253 C 0 39.176 11.328 50.505 25.251 50.505 C 39.174 50.505 50.502 39.176 50.502 25.253 C 50.502 11.33 39.174 0.002 25.251 0.002 Z M 25.251 47.986 C 12.718 47.986 2.519 37.787 2.519 25.253 C 2.519 12.72 12.718 2.521 25.251 2.521 C 37.785 2.521 47.983 12.72 47.983 25.253 C 47.983 37.787 37.785 47.986 25.251 47.986 Z M 36.759 12.714 C 34.634 11.706 32.338 11.874 30.759 13.163 C 29.273 14.389 28.403 16.136 27.564 17.82 C 26.207 20.536 25.259 22.212 22.962 22.371 C 20.98 22.501 20.031 21.456 18.654 19.747 C 17.449 18.248 16.084 16.547 13.565 16.547 C 10.067 16.547 7.892 19.89 7.892 25.268 C 7.892 30.273 9.517 35.627 14.078 35.627 C 16.286 35.627 17.55 33.821 18.667 32.226 C 20.149 30.114 21.199 28.846 23.323 29.114 C 25.397 29.375 26.476 31.18 27.728 33.271 C 28.538 34.623 29.373 36.021 30.558 37.063 C 31.59 37.978 32.846 38.444 34.16 38.444 C 34.975 38.444 35.81 38.263 36.629 37.898 C 40.366 36.219 42.595 31.436 42.595 25.109 C 42.595 18.781 40.412 14.457 36.755 12.723 Z M 35.6 35.593 C 34.382 36.143 33.156 35.988 32.233 35.169 C 31.338 34.384 30.641 33.212 29.898 31.974 C 28.513 29.656 26.938 27.028 23.646 26.612 C 23.359 26.576 23.07 26.557 22.781 26.557 C 19.565 26.557 17.873 28.976 16.609 30.777 C 15.597 32.226 14.921 33.103 14.086 33.103 C 13.628 33.103 12.23 33.103 11.252 30.525 C 10.5 28.543 10.42 26.188 10.42 25.264 C 10.42 24.227 10.571 19.063 13.574 19.063 C 14.82 19.063 15.539 19.877 16.697 21.321 C 18.049 23.005 19.733 25.092 23.134 24.882 C 26.993 24.618 28.496 21.603 29.823 18.941 C 30.579 17.421 31.296 15.985 32.363 15.107 C 33.173 14.444 34.445 14.402 35.684 14.986 C 38.443 16.296 40.088 20.075 40.088 25.096 C 40.088 31.344 37.775 34.615 35.604 35.589 Z&quot; fill=&quot;transparent&quot; height=&quot;50.50472029104867px&quot; id=&quot;O7DO1a7NB&quot; transform=&quot;translate(2.75 2.75)&quot; width=&quot;50.502480000000034px&quot;><path d=&quot;M 0 0 L 50.502 0 L 50.502 50.502 L 0 50.502 Z&quot; fill=&quot;transparent&quot; height=&quot;50.502480000000105px&quot; id=&quot;PHvw6PBjN&quot; transform=&quot;translate(0 0)&quot; width=&quot;50.50248000000001px&quot;/><path d=&quot;M 25.251 0 C 11.328 0 0 11.328 0 25.251 C 0 39.174 11.328 50.502 25.251 50.502 C 39.174 50.502 50.502 39.174 50.502 25.251 C 50.502 11.328 39.174 0 25.251 0 Z M 25.251 47.983 C 12.718 47.983 2.519 37.785 2.519 25.251 C 2.519 12.718 12.718 2.519 25.251 2.519 C 37.785 2.519 47.983 12.718 47.983 25.251 C 47.983 37.785 37.785 47.983 25.251 47.983 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;50.50248001089358px&quot; id=&quot;eo8asvEbY&quot; transform=&quot;translate(0 0.002)&quot; width=&quot;50.502480000000034px&quot;/><path d=&quot;M 28.867 0.652 C 26.742 -0.356 24.445 -0.188 22.866 1.102 C 21.38 2.328 20.511 4.074 19.671 5.758 C 18.315 8.474 17.366 10.15 15.07 10.309 C 13.088 10.44 12.139 9.394 10.762 7.685 C 9.557 6.186 8.192 4.486 5.673 4.486 C 2.175 4.486 0 7.828 0 13.206 C 0 18.211 1.625 23.565 6.185 23.565 C 8.394 23.565 9.657 21.759 10.774 20.164 C 12.256 18.052 13.306 16.784 15.431 17.053 C 17.505 17.313 18.584 19.118 19.835 21.209 C 20.646 22.561 21.481 23.96 22.665 25.001 C 23.698 25.916 24.953 26.382 26.268 26.382 C 27.082 26.382 27.918 26.202 28.736 25.836 C 32.473 24.157 34.703 19.375 34.703 13.047 C 34.703 6.719 32.519 2.395 28.862 0.661 Z M 27.708 23.531 C 26.49 24.081 25.264 23.926 24.34 23.107 C 23.446 22.322 22.749 21.151 22.006 19.912 C 20.62 17.594 19.046 14.966 15.754 14.55 C 15.467 14.514 15.178 14.496 14.889 14.496 C 11.673 14.496 9.981 16.914 8.717 18.715 C 7.705 20.164 7.029 21.041 6.193 21.041 C 5.736 21.041 4.337 21.041 3.359 18.463 C 2.608 16.482 2.528 14.126 2.528 13.202 C 2.528 12.165 2.679 7.001 5.681 7.001 C 6.928 7.001 7.646 7.815 8.805 9.26 C 10.157 10.944 11.841 13.03 15.242 12.82 C 19.1 12.556 20.604 9.541 21.93 6.879 C 22.686 5.359 23.404 3.923 24.471 3.046 C 25.281 2.382 26.553 2.34 27.792 2.924 C 30.55 4.234 32.196 8.013 32.196 13.035 C 32.196 19.282 29.883 22.553 27.712 23.527 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;26.382146127039654px&quot; id=&quot;MWrwuIex5&quot; transform=&quot;translate(7.892 12.062)&quot; width=&quot;34.702920039736426px&quot;/></g></g></svg>'),
    label: 'Gas',
    body: 'Users pay HYPE for transactions on the HyperEVM, and HIP-1 and HIP-3 deployers pay HYPE for permissionless market deployment on HyperCore',
  },
  // { empty: true, label: 'gap' },
  {
    icon: iconSrc('data:image/svg+xml,<svg display=&quot;block&quot; role=&quot;presentation&quot; viewBox=&quot;0 0 56 56&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;><g d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z M 41.181 16.617 L 39.39 14.851 L 23.926 30.512 L 17.914 22.868 L 15.938 24.425 L 23.712 34.309 Z M 5.508 7.09 L 5.508 53.951 L 14.322 45.371 C 15.778 43.954 17.704 43.173 19.734 43.173 L 50.494 43.173 L 50.494 7.09 L 5.504 7.09 Z M 45.464 40.652 L 19.738 40.652 C 17.062 40.652 14.49 41.696 12.569 43.563 L 8.025 47.985 L 8.025 12.124 C 8.025 10.735 9.154 9.607 10.542 9.607 L 45.464 9.607 C 46.852 9.607 47.981 10.735 47.981 12.124 L 47.981 38.135 C 47.981 39.523 46.852 40.652 45.464 40.652 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;qlAZVPIiE&quot; width=&quot;56px&quot;><path d=&quot;M 0 56 L 0 0 L 56 0 L 56 56 Z&quot; fill=&quot;transparent&quot; height=&quot;56px&quot; id=&quot;g5j6PetiA&quot; width=&quot;56px&quot;/><path d=&quot;M 25.243 1.766 L 23.451 0 L 7.988 15.661 L 1.976 8.017 L 0 9.574 L 7.774 19.458 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;19.457732000000007px&quot; id=&quot;RIxYe1tWO&quot; transform=&quot;translate(15.938 14.851)&quot; width=&quot;25.242868px&quot;/><path d=&quot;M 0.004 0 L 0.004 46.861 L 8.818 38.282 C 10.274 36.864 12.2 36.084 14.23 36.084 L 44.99 36.084 L 44.99 0 L 0 0 Z M 39.96 33.562 L 14.235 33.562 C 11.558 33.562 8.986 34.607 7.065 36.474 L 2.521 40.895 L 2.521 5.034 C 2.521 3.646 3.65 2.517 5.039 2.517 L 39.96 2.517 C 41.349 2.517 42.477 3.646 42.477 5.034 L 42.477 31.045 C 42.477 32.434 41.349 33.562 39.96 33.562 Z&quot; fill=&quot;rgb(151, 252, 228)&quot; height=&quot;46.86099600000001px&quot; id=&quot;V8AXNRwwL&quot; transform=&quot;translate(5.504 7.09)&quot; width=&quot;44.99006400000001px&quot;/></g></svg>'),
    label: 'Governance',
    body: 'Validators vote on protocol decisions, weighted by user-delegated stake',
  },
]
</script>

<style scoped>
.token {
  background-color: #072723;
  color: #fff;
}

.column {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  border-right: 1px solid rgba(232, 244, 239, 0.18);
  border-bottom: 1px solid rgba(232, 244, 239, 0.18);
  border-left: 1px solid rgba(232, 244, 239, 0.18);
}

/* .column::before,
.column::after {
  content: "";
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(232, 244, 239, 0.18);
  pointer-events: none;
}

.column::before {
  left: 150px;
}

.column::after {
  right: 150px;
} */

.stage {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  /* padding: 48px 150px 40px; */
}

.mark {
  position: absolute;
  left: 50%;
  top: 0;
  width: min(640px, 72%);
  height: 100%;
  object-fit: contain;
  transform: translateX(-50%);
  mix-blend-mode: screen;
  pointer-events: none;
}

h2 {
  position: absolute;
  max-width: 460px;
  font-size: 32px;
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
  left: 40px;
  bottom: 40px;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  border-top: 1px solid rgba(232, 244, 239, 0.18);
}

.grid li {
  width: 33.33%;
  min-height: 210px;
  padding: 32px 28px 40px;
  border-top: 1px solid rgba(232, 244, 239, 0.18);
  border-right: 1px solid rgba(232, 244, 239, 0.18);
}

.grid li:nth-child(-n + 3) {
  border-top: 0;
}

.grid li:nth-child(3n) {
  border-right: 0;
}

.grid li:nth-child(4n) {
  width: 66.66%;
}

.grid li:nth-child(4n) .body{
  max-width: 60%;
}

.grid img {
  width: 56px;
  height: 56px;
}

.label {
  margin-top: 28px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.body {
  max-width: 280px;
  margin-top: 10px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.35;
}

@media (max-width: 800px) {
  .column {
    border-right: 0;
    border-left: 0;
  }

  .stage {
    min-height: 380px;
    padding: 0;
  }

  h2 {
    right: 20px;
    bottom: 28px;
    left: 20px;
    max-width: none;
    font-size: 26px;
  }

  .grid {
    display: block;
    margin: 0;
  }

  .grid li,
  .grid li:nth-child(4n),
  .grid li:nth-child(-n + 3),
  .grid li:nth-child(3n) {
    width: 100%;
    min-height: 0;
    padding: 28px 20px 32px;
    border-top: 1px solid rgba(232, 244, 239, 0.18);
    border-right: 0;
  }

  .grid li:first-child {
    border-top: 0;
  }

  .grid li:nth-child(4n) .body,
  .body {
    max-width: none;
  }

  .empty {
    display: none;
  }
}
</style>
