abi <abi/4.0>,
include <tunables/global>

profile auro-gen /opt/Open\ Generative\ AI/auro-gen flags=(unconfined) {
  userns,
  include if exists <local/auro-gen>
}
