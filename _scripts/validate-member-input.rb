#!/usr/bin/env ruby

require "yaml"
require "pathname"

root = Pathname(__dir__).join("..", "member-input")
required = %w[name image description status role order]
errors = []
records = Dir[root.join("*").to_s].flat_map do |entry|
  next [] unless File.directory?(entry) && File.basename(entry) != "_template"
  Dir[File.join(entry, "member.md")]
end

records.each do |path|
  text = File.read(path)
  front_matter = text.match(/\A---\s*\n(.*?)\n---\s*\n/m)
  unless front_matter
    errors << "#{path}: missing YAML front matter"
    next
  end
  data = YAML.safe_load(front_matter[1]) || {}
  required.each { |key| errors << "#{path}: missing #{key}" if data[key].nil? || data[key].to_s.empty? }
  errors << "#{path}: links must be a map" if data["links"] && !data["links"].is_a?(Hash)
  errors << "#{path}: order must be numeric" unless data["order"].to_s.match?(/\A\d+\z/)
end

if errors.empty?
  puts "Member intake OK: #{records.length} profile(s) checked."
  exit 0
end

warn errors.join("\n")
exit 1
