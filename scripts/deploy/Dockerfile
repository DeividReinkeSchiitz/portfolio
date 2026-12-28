FROM alpine:3.23@sha256:469c9ea410b9215eaee7976ba6c0639039b444be8e5d638f7abbada189971eb2

RUN apk add --no-cache iproute2 openvpn openssh-client
COPY connect.sh /usr/local/bin/connect.sh
ENTRYPOINT ["/bin/sh", "/usr/local/bin/connect.sh"]
